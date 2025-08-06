import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import HeroSection from "../components/HeroSection";
import ServicesList from "../components/services/ServicesList"; // Renamed for clarity
import Spinner from "../components/Spinner"; // Assuming you have a Spinner component

const serviceTypeDetails = {
  hallBooking: {
    title: "حجز القاعات",
    description: "إختر قاعة زفافك من أفضل القاعات التي إخترناها لك بعناية",
    backgroundImage:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg",
  },
  photographyVideo: {
    title: "التصوير والفيديو",
    description: "وثق لحظاتك السعيدة بأفضل جودة مع مصورينا المحترفين",
    backgroundImage:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952217/564a8fd40adfb535bad9e0f4e9f2f5be0fc2fb6f_zxphrj.jpg",
  },
  musicProcession: {
    title: "الزفة والموسيقى",
    description: "أضف لمسة من البهجة والفرح مع أفضل فرق الزفة والموسيقى",
    backgroundImage:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952218/ad049496f32b3936b5983716675bac0185685b19_kzjqis.jpg",
  },
  decoration: {
    title: "الديكور والكوشة",
    description: "زين قاعتك بأحدث التصاميم والديكورات الخلابة",
    backgroundImage:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952218/59fbd707365a2118fa9e888d839b2bc81a972220_nhicec.jpg",
  },
  eventOrganization: {
    title: "تنظيم الحفل",
    description: "دعنا نهتم بكل تفاصيل حفلك لنجعله يوماً لا يُنسى",
    backgroundImage:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952218/e64cbaa01e672f18d4c50e860f5cf3406e3b91c7_d5mblj.jpg",
  },
  weddingFavors: {
    title: "توزيعات الزفاف",
    description: "شارك ضيوفك الفرحة بهدايا تذكارية مميزة",
    backgroundImage:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952219/30e8d9277e820b5bd0359a1327159dca3866d663_qm0gdy.jpg",
  },
};

export default function Services() {
  const { servicesId } = useParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const currentServiceDetails = serviceTypeDetails[servicesId] || {
    title: "الخدمات",
    description: "تصفح مجموعتنا المتنوعة من خدمات الأفراح",
    backgroundImage:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg", // Default image
  };

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`/api/services?type=${servicesId}`);
        if (res.data.success) {
          setServices(res.data.services);
        } else {
          setError(res.data.message || "Failed to fetch services");
        }
      } catch (err) {
        setError(err.message || "An error occurred while fetching services");
      }
      setLoading(false);
    };

    if (servicesId) {
      fetchServices();
    }
  }, [servicesId]);

  return (
    <div className="pt-20">
      <HeroSection
        backgroundImage={currentServiceDetails.backgroundImage}
        title={currentServiceDetails.title}
        description={currentServiceDetails.description}
      />
      <div className="py-12 bg-gray-50">
        <div className="container  mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Spinner />
            </div>
          ) : error ? (
            <div className="text-center text-red-500 text-xl py-10">
              <p>خطأ في تحميل الخدمات: {error}</p>
            </div>
          ) : services.length > 0 ? (
            <ServicesList services={services} />
          ) : (
            <div className="text-center text-gray-500 text-xl py-10">
              <p>لا توجد خدمات متاحة حالياً لهذا النوع.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
