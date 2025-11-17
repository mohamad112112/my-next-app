import React from 'react';
import Ping from "@/components/Ping";
import { client } from '@/sanity/lib/client';
import { STARTUP_VIEWS_QUERY } from '@/sanity/lib/queries';
import { writeClient } from '@/sanity/lib/write-client';

const View = async ({ id }: { id: string }) => {
  const startup = await client
    .withConfig({ useCdn: false })
    .fetch(STARTUP_VIEWS_QUERY, { id });

  const currentViews = startup?.views ?? 0;

  // تحديث عدد المشاهدات (عدم انتظار العملية حتى لا تؤخر الرندر)
  writeClient
    .patch(id)
    .set({ views: currentViews + 1 })
    .commit()
    .catch(console.error); // من الأفضل التعامل مع الأخطاء

  return (
    <div className="view-container">
      <div className="absolute -top-2 -right-2"></div>
      <Ping />
      <p className="view-text">
        <span className="font-black">{currentViews} views</span>
      </p>
    </div>
  );
};

export default View;
