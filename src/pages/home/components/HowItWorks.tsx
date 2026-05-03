const steps = [
  {
    step: '01',
    icon: 'ri-camera-line',
    title: 'Spot the Problem',
    description: 'Notice a broken road, garbage pile, or flooded street? Take a photo and note the location.',
  },
  {
    step: '02',
    icon: 'ri-file-add-line',
    title: 'Submit a Report',
    description: 'Fill out our simple form with the issue category, description, and pin the exact location on the map.',
  },
  {
    step: '03',
    icon: 'ri-eye-line',
    title: 'Track Progress',
    description: 'Your report goes live on the community map. Authorities are notified and the status is updated in real-time.',
  },
  {
    step: '04',
    icon: 'ri-checkbox-circle-line',
    title: 'Issue Resolved',
    description: 'Once fixed, the report is marked as resolved. The community can see the improvement together.',
  },
];
export default function HowItWorks() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E8533A] border border-[#E8533A]/30 px-3 py-1 rounded-full">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            How It Works
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm leading-relaxed">
            Reporting a community issue takes less than 2 minutes. Here&apos;s how the process works from start to resolution.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+32px)] right-[-calc(50%-32px)] h-px bg-gray-200 w-full" />
              )}
              <div className="relative w-16 h-16 flex items-center justify-center rounded-full bg-[#E8533A]/10 mb-5 z-10">
                <i className={`${step.icon} text-2xl text-[#E8533A]`}></i>
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-[#E8533A] text-white text-[10px] font-bold rounded-full">
                  {step.step}
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}