import React from 'react';
import { FaRegHeart } from 'react-icons/fa';

const ArticleCard = ({ imageUrl, title, readCount, articleLink = "#" }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col">
      <div className="relative">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
        <button 
          aria-label="Add to favorites"
          className="cursor-pointer absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
        >
          <FaRegHeart className="text-gray-700 text-lg" />
        </button>
      </div>
      <div className="p-4 text-right flex-grow flex flex-col">
        <h3 className="text-md font-bold text-gray-800 mb-1">{title}</h3>
        <p className="text-xs text-gray-500 mb-3">
          عدد مرات القراءة : {readCount}
        </p>
        <a
          href={articleLink}
          className="mt-auto w-full bg-pink-200 text-pink-700 font-semibold py-2 px-4 rounded-lg hover:bg-pink-300 transition-colors text-center text-sm"
        >
          قراءة
        </a>
      </div>
    </div>
  );
};

export default ArticleCard;