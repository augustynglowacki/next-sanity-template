import { NextResponse } from 'next/server';

export const runtime = 'edge';

interface GitHubFile {
  name: string;
  sha: string;
  path: string;
  type: 'file' | 'dir';
  size: number;
  url: string;
  html_url: string;
  git_url: string;
  download_url: string;
}

async function createBranch(owner: string, repo: string) {
  // Get the default branch SHA
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });
  const repoData = await response.json();
  const defaultBranch = repoData.default_branch;

  // Get the SHA of the default branch
  const refResponse = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/git/refs/heads/${defaultBranch}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    }
  );
  const refData = await refResponse.json();

  // Create the backups branch
  await fetch(`https://api.github.com/repos/${owner}/${repo}/git/refs`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ref: 'refs/heads/backups',
      sha: refData.object.sha,
    }),
  });
}

async function cleanupOldBackups(owner: string, repo: string) {
  // List all files in the backups directory
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/studio/backups?ref=backups`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    }
  );

  if (!response.ok) {
    // If directory doesn't exist yet, no cleanup needed
    if (response.status === 404) return;
    const error = await response.text();
    throw new Error(`Failed to list backups: ${error}`);
  }

  const files = (await response.json()) as GitHubFile[];

  // Sort files by name (which includes timestamp) in descending order
  const sortedFiles = files
    .filter((file: GitHubFile) => file.name.endsWith('.tar.gz'))
    .sort((a: GitHubFile, b: GitHubFile) => b.name.localeCompare(a.name));

  // Delete all but the 3 most recent backups
  for (const file of sortedFiles.slice(3)) {
    await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents/studio/backups/${file.name}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `Cleanup: Remove old backup ${file.name}`,
          sha: file.sha,
          branch: 'backups',
        }),
      }
    );
  }
}

async function uploadToGitHub(content: string, filename: string) {
  try {
    const repoUrl = process.env.VERCEL_GIT_REPO_SLUG;
    const owner =
      process.env.VERCEL_GIT_REPO_OWNER ||
      process.env.GITHUB_REPOSITORY_OWNER ||
      'augustynglowacki';

    if (!repoUrl || !owner) {
      throw new Error(`Missing repository info: repoUrl=${repoUrl}, owner=${owner}`);
    }

    // Try to upload the file
    let response = await fetch(
      `https://api.github.com/repos/${owner}/${repoUrl}/contents/studio/backups/${filename}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `Backup: ${filename}`,
          content: Buffer.from(content).toString('base64'),
          branch: 'backups',
        }),
      }
    );

    // If branch doesn't exist, create it and try again
    if (response.status === 404) {
      console.log('Backups branch not found, creating it...');
      await createBranch(owner, repoUrl);

      // Retry the upload
      response = await fetch(
        `https://api.github.com/repos/${owner}/${repoUrl}/contents/studio/backups/${filename}`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: `Backup: ${filename}`,
            content: Buffer.from(content).toString('base64'),
            branch: 'backups',
          }),
        }
      );
    }

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`GitHub API error: ${response.status} ${error}`);
    }

    // Clean up old backups after successful upload
    await cleanupOldBackups(owner, repoUrl);

    return response.json();
  } catch (error) {
    console.error('Upload to GitHub failed:', error);
    throw error;
  }
}

export async function GET(request: Request) {
  try {
    // Verify required environment variables
    if (!process.env.GITHUB_TOKEN) {
      throw new Error('GITHUB_TOKEN is not set');
    }
    if (!process.env.SANITY_BACKUP_TOKEN) {
      throw new Error('SANITY_BACKUP_TOKEN is not set');
    }
    if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
      throw new Error('NEXT_PUBLIC_SANITY_PROJECT_ID is not set');
    }
    if (!process.env.NEXT_PUBLIC_SANITY_DATASET) {
      throw new Error('NEXT_PUBLIC_SANITY_DATASET is not set');
    }

    // Verify secret token
    const { searchParams } = new URL(request.url);
    const secret = searchParams.get('secret');

    if (secret !== process.env.BACKUP_WEBHOOK_SECRET) {
      console.error('Invalid webhook secret');
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Export dataset
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const exportUrl = `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2024-02-27/data/export/${process.env.NEXT_PUBLIC_SANITY_DATASET}`;

    console.log('Fetching Sanity export from:', exportUrl);
    const response = await fetch(exportUrl, {
      headers: {
        Authorization: `Bearer ${process.env.SANITY_BACKUP_TOKEN}`,
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Sanity export failed: ${response.status} ${error}`);
    }

    const backup = await response.text();
    const filename = `${process.env.NEXT_PUBLIC_SANITY_DATASET}-${timestamp}.tar.gz`;

    console.log('Uploading backup to GitHub:', filename);
    await uploadToGitHub(backup, filename);

    return NextResponse.json({
      success: true,
      message: 'Backup uploaded to GitHub',
      timestamp,
      filename,
    });
  } catch (error) {
    console.error('Backup failed:', error);
    return NextResponse.json(
      {
        error: 'Backup failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
