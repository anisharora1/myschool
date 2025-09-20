import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "This school has been amazing for my child's development. The teachers are caring, the curriculum is excellent, and my daughter loves coming to school every day.",
      name: "Sarah Johnson",
      designation: "Parent of Emma (Grade 2)",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The facilities are top-notch and the staff is incredibly professional. My son has learned so much and truly enjoys his time here. Highly recommended!",
      name: "Michael Chen",
      designation: "Parent of Alex (Grade 1)",
      src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Outstanding education and nurturing environment. The school truly cares about each child's success and my daughter has flourished here beyond our expectations.",
      name: "Emily Rodriguez",
      designation: "Parent of Sofia (Grade 3)",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The attention to individual learning needs and the innovative teaching methods have completely transformed my child's learning experience. This is exactly what we were looking for.",
      name: "David Thompson",
      designation: "Parent of James (Grade 2)",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The school's commitment to holistic development and the warm, welcoming atmosphere make it the perfect place for our children to grow and learn.",
      name: "Lisa Williams",
      designation: "Parent of Maya (Grade 1)",
      src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <div className="w-full py-10 md:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Header Section */}
        <div className="text-center mb-2 md:mb-12 lg:mb-16">
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#04162F] mb-4 md:mb-6">
            What Parents Say
          </h2>
          <p className="text-gray-600 text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            Hear from our satisfied parents about their experience with our school and how we've helped their children thrive
          </p>
        </div>

        {/* Testimonials Component */}
        <div className="max-w-7xl mx-auto">
          <AnimatedTestimonials testimonials={testimonials} />
        </div>
    </div>
  );
}
