import React from 'react';
import './Skeleton.css';

const ProductSkeleton: React.FC = () => {
  return (
    <div className="skeletonCard">
      <div className="skeletonImage"></div>
      <div className="skeletonContent">
        <div className="skeletonLineShort"></div>
        <div className="skeletonLineFull"></div>
        <div className="skeletonLineFull"></div>
        <div className="skeletonFooter">
          <div className="skeletonPrice"></div>
          <div className="skeletonBtn"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
