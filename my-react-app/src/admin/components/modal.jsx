import { Link } from "lucide-react";
import React from "react";
import { X, Bell } from "lucide-react";

export const Modal = ({ onClose }) => {
  const notifications = [
    {
      id: 1,
      title: "New Report Submitted",
      message: "John Doe submitted a maintenance report.",
      time: "2 mins ago",
    },
    {
      id: 2,
      title: "Report Assigned",
      message: "A high-priority report has been assigned to you.",
      time: "15 mins ago",
    },
    {
      id: 3,
      title: "System Update",
      message: "The system will undergo maintenance tonight.",
      time: "1 hour ago",
    },

        {
      id: 4,
      title: "System Update",
      message: "The ceo just dropped a comment on your latesst repot.",
      time: "3 hour ago",
    },

  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">

          <div className="flex items-center gap-2">
            <Bell className="text-blue-600" size={22} />
            <h2 className="text-lg font-semibold">
              Notifications
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>

        </div>

        {/* Notifications */}
        <div className="max-h-96 overflow-y-auto">

          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="cursor-pointer border-b px-6 py-4 transition hover:bg-gray-50"
            >
              <h3 className="font-medium">
                {notification.title}
              </h3>

              <p className="mt-1 text-sm text-gray-600">
                {notification.message}
              </p>

              <span className="mt-2 block text-xs text-gray-400">
                {notification.time}
              </span>
            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="border-t p-4">
         <Link
  to="/notifications"
  className="block w-full rounded-lg cursor-pointer bg-slate-900 py-3 text-center text-white transition hover:bg-slate-800"
>
  View All Notifications
</Link>
        </div>

      </div>
    </div>
  );
};