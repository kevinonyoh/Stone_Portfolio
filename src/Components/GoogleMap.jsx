import React from "react";

const GoogleMap = () => {
  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden shadow-lg">
      <iframe
        title="Far Rockaway Map"
        width="100%"
        height="100%"
        loading="lazy"
        allowFullScreen
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.8185682781276!2d-73.77714908459453!3d40.59939177934109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2660fae68f1db%3A0x6ff18a65bfc5b2f0!2sFar%20Rockaway%2C%20Queens%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1699000000000"
        style={{ border: 0 }}
      ></iframe>
    </div>
  );
};

export default GoogleMap;
