import React from "react";
import ProfileSettings from "./ProfileSettings";
import PasswordSettings from "./PasswordSettings";
import LoadingSpinner from "./LoadingSpinner";
import { useUser } from "../../../components/UserContext";

const Settings = () => {
  const { user, updateUser } = useUser();

  if (!user) return <LoadingSpinner message="جاري التحميل..." />;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-right">
        الإعدادات
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProfileSettings user={user} onUserUpdate={updateUser} />
        <PasswordSettings />
      </div>
    </div>
  );
};

export default Settings;
