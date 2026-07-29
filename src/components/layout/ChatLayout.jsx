import React from 'react';

export const ChatLayout = ({ children, sidebar }) => {
  return (
    <div className="min-h-screen bg-[#0B1120] text-white flex pt-20">
      {/* Main Conversation Area */}
      <main className="flex-1 flex flex-col items-center border-r border-white/10 pb-24 max-h-[calc(100vh-5rem)] overflow-y-auto">
        <div className="w-full max-w-3xl px-4 py-8">
          {children}
        </div>
      </main>

      {/* Right Sidebar */}
      <aside className="w-80 hidden lg:block bg-[#111827] overflow-y-auto max-h-[calc(100vh-5rem)] p-6">
        {sidebar}
      </aside>
    </div>
  );
};
