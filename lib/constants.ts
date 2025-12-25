export type EventItem = {
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  image: string;
};

export const events: EventItem[] = [
  {
    title: "React Conf 2024",
    slug: "react-conf-2024",
    date: "May 15, 2024",
    time: "09:00 AM",
    location: "Henderson, NV",
    image: "/images/event2.png",
  },
  {
    title: "Next.js Conf",
    slug: "nextjs-conf",
    date: "October 24, 2024",
    time: "10:00 AM",
    location: "San Francisco, CA",
    image: "/images/event1.png",
  },
  {
    title: "Vercel Ship",
    slug: "vercel-ship",
    date: "May 23, 2024",
    time: "11:00 AM",
    location: "New York, NY",
    image: "/images/event2.png",
  },
  {
    title: "AWS re:Invent",
    slug: "aws-reinvent",
    date: "December 2, 2024",
    time: "08:00 AM",
    location: "Las Vegas, NV",
    image: "/images/event3.png",
  },
  {
    title: "GitHub Universe",
    slug: "github-universe",
    date: "November 8, 2024",
    time: "09:30 AM",
    location: "San Francisco, CA",
    image: "/images/event4.png",
  },
  {
    title: "Google I/O",
    slug: "google-io",
    date: "May 14, 2024",
    time: "10:00 AM",
    location: "Mountain View, CA",
    image: "/images/event5.png",
  },
   {
    title: "Vuejs",
    slug: "vuejs",
    date: "May 14, 2025",
    time: "10:00 AM",
    location: "Ain Benian, Algeria",
    image: "/images/event-full.png",
  },
];
