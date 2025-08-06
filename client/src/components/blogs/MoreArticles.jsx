import React from "react";
import ArticleCard from "./ArticleCard";

const articlesData = [
  {
    id: 1,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "فساتين وأزياء الزفاف",
    readCount: 25,
    articleLink: "#article-1",
  },
  {
    id: 2,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "أجمل تسريحات العروس",
    readCount: 18,
    articleLink: "#article-2",
  },
  {
    id: 3,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "اختيار كيكة الزفاف",
    readCount: 32,
    articleLink: "#article-3",
  },
  {
    id: 4,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "أحذية زفاف مريحة",
    readCount: 40,
    articleLink: "#article-4",
  },
  {
    id: 5,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "نصائح لاختيار القاعة",
    readCount: 22,
    articleLink: "#article-5",
  },
  {
    id: 6,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "أفكار لتصوير الزفاف",
    readCount: 30,
    articleLink: "#article-6",
  },
  {
    id: 7,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "باقات ورد للعروس",
    readCount: 15,
    articleLink: "#article-7",
  },
  {
    id: 8,
    imageUrl:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
    title: "شهر عسل اقتصادي",
    readCount: 50,
    articleLink: "#article-8",
  },
];

const MoreArticlesGrid = () => {
  return (
    <div className="container  mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-32">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 md:mb-10 text-right">
        المزيد من المقالات المفيدة
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {articlesData.map((article) => (
          <ArticleCard
            key={article.id}
            imageUrl={article.imageUrl}
            title={article.title}
            readCount={article.readCount}
            articleLink={article.articleLink}
          />
        ))}
      </div>
    </div>
  );
};

export default MoreArticlesGrid;
