import React from "react";
import { Link } from "react-router-dom";

const ServicesList = ({ services }) => {
  if (!services || services.length === 0) {
    return (
      <p className="text-center text-gray-500 text-xl py-10">
        لا توجد خدمات متاحة حالياً.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service) => (
        <div
          key={service._id}
          className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
        >
          <Link to={`/service/${service._id}`}>
            {" "}
            <div className="h-64 overflow-hidden">
              <img
                src={
                  service.images && service.images.length > 0
                    ? service.images[0]
                    : "https://res.cloudinary.com/dcbnfague/image/upload/v1719788238/default-service_gff9j2.svg"
                }
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3
                className="text-xl font-semibold text-gray-800 mb-2 truncate"
                title={service.title}
              >
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mb-1 truncate">
                {service.description}
              </p>
              <p className="text-pink-500 font-bold text-lg mb-3">
                ${service.price}
              </p>
              {service.provider && (
                <div className="flex gap-2 items-center text-sm text-gray-500 mt-2">
                  <img
                    src={service.provider.profilePic || "/default-avatar.svg"}
                    alt={service.provider.name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span>{service.provider.name}</span>
                </div>
              )}
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ServicesList;
