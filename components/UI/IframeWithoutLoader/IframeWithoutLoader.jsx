import React from "react";
import styles from "./IframeWithoutLoader.module.css";

const IframeWithoutLoader = ({ className = "", src, title, ...props }) => {
  return (
    <>
      <iframe {...props} className={`${styles.iframe} ${className}`} src={src} title={title} allow="autoplay" allowFullScreen width="100%" height="100%" />
    </>
  );
};

export default IframeWithoutLoader;
