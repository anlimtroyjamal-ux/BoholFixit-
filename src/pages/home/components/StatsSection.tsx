import { useEffect, useRef, useState } from 'react';
const stats = [
  { value: 847, label: 'Issues Reported', icon: 'ri-file-list-3-line', color: 'text-[#E8533A]' },
  { value: 623, label: 'Problems Resolved', icon: 'ri-checkbox-circle-line', color: 'text-green-500' },
  { value: 47, label: 'Barangays Covered', icon: 'ri-map-pin-2-line', color: 'text-sky-500' },
  { value: 1200, label: 'Active Residents', icon: 'ri-group-line', color: 'text-yellow-500' },
];
function AnimatedCounter({ target, duration = 1500 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{count.toLocaleString()}</span>;
}
export default function StatsSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 mb-4">
                <i className={`${stat.icon} text-2xl ${stat.color}`}></i>
              </div>
              <p className={`text-4xl md:text-5xl font-extrabold ${stat.color} mb-1`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                <AnimatedCounter target={stat.value} />
                <span className="text-2xl">+</span>
              </p>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}