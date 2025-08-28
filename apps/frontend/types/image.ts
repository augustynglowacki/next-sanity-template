export interface ImageAssetType {
  _ref?: string;
  _id?: string;
  url: string;
  metadata: {
    dimensions: {
      width: number;
      height: number;
      aspectRatio: number;
    };
    lqip?: string;
  };
  altText?: string;
  extension?: string;
}
