import React from "react";

const Footer = ({ lastUpdated, articleCount }) => {
  return (
    <div className="mt-16 py-10 border-t border-gray-200 text-center text-gray-500 text-sm bg-gray-100">
      <div>
        <div>© 2024 COVID-19  All rights reserved.</div>

        <div className="mt-2">
          <small>
            Data source: disease.sh API | Last update: {lastUpdated} |{" "}
            {articleCount} articles available
          </small>
        </div>
      </div>
    </div>
  );
};

export default Footer;
