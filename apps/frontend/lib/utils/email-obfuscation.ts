export function obfuscateEmail(email: string): string {
  const [user, domain] = email.split('@');
  const [domainName, ...tldParts] = (domain || '').split('.');
  const tld = tldParts.join('.') || '';
  return `${user?.replace(/./g, '•')} [at] ${domainName?.replace(/./g, '•')} [dot] ${tld?.replace(/./g, '•')}`;
}

export function deobfuscateEmail(user: string, domainName: string, tld: string): string {
  return `${user}@${domainName}${tld ? `.${tld}` : ''}`;
}
