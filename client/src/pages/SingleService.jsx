import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ServiceDetailHero from "../components/services/ServiceDetailHero";
import ServicesCard from "../components/services/ServicesCard";
import ReviewSection from "../components/services/ReviewSection";
import Spinner from "../components/Spinner";

const SingleService = () => {
  const { serviceId } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedServices, setRelatedServices] = useState([]);

  useEffect(() => {
    const fetchService = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`/api/services/${serviceId}`);
        setService(res.data.service);

        // Fetch related services based on the type of the fetched service
        const relatedRes = await axios.get(
          `/api/services?type=${res.data.service.type}`
        );
        // Filter out the current service from related services
        const filteredRelatedServices = relatedRes.data.services.filter(
          (relService) => relService._id !== serviceId
        );
        setRelatedServices(filteredRelatedServices);
      } catch (err) {
        console.error("Error fetching service:", err);
        setError(
          err.response?.data?.message || "حدث خطأ أثناء جلب بيانات الخدمة"
        );
      }
      setLoading(false);
    };

    if (serviceId) fetchService();
  }, [serviceId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500">
        <p className="text-2xl">خطأ</p>
        <p>{error}</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="text-center py-10">
        <p className="text-2xl">لم يتم العثور على الخدمة.</p>
      </div>
    );
  }

  const serviceDetails = {
    uniqueId: new Date().getTime().toString(),
    id: service._id,
    name: service.title,
    mainImageUrl: service.images && service.images[0],
    thumbnailImages: service.images || [],
    price: service.price.toString(),
    currency: "$",
    details: service.description,
    location: service.location || "موقع غير معروف",
    type: service.type,
    provider: service.provider,
    description: service.description,
    averageRating: service.averageRating,
    numReviews: service.numReviews,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28">
      <ServiceDetailHero {...serviceDetails} />
      {/* Review Section */}
      <ReviewSection serviceId={serviceId} />
      {relatedServices.length > 0 && (
        <div className="mb-20 md:mb-26">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8">
            إقتراحات آخرى قد تناسبك :
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {relatedServices.map((relService) => (
              <ServicesCard
                key={relService._id}
                _id={relService._id}
                imageUrl={
                  relService.images && relService.images.length > 0
                    ? relService.images[0]
                    : "/default-service.svg"
                }
                rating={relService.rating}
                title={relService.title}
                description={relService.description}
                price={relService.price}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleService;
