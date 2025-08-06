import React from "react";
import CreateServiceForm from "./CreateServiceForm";
import CurrentServices from "./CurrentServices";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 lg:gap-8">
      <div className="xl:col-span-2">
        <CreateServiceForm />
      </div>
      <div className="xl:col-span-3">
        <CurrentServices />
      </div>
    </div>
  );
}
