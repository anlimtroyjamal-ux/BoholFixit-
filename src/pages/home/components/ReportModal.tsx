import { useState, useRef, useEffect, useCallback } from 'react';
import type { Issue } from '@/mocks/issues';
import { addIssue } from '@/hooks/useIssuesStore';
import { MUNICIPALITY_NAMES, getBarangays } from '@/mocks/boholData';
import MapPicker from '@/components/feature/MapPicker';

interface Props {
  open: boolean;
  onClose: () => void;
}

type FormData = {
  title: string;
  category: string;
  municipality: string;
  barangay: string;
  reporter: string;
  description: string;
};

type Step = 'form' | 'success';

const CATEGORIES = ['Garbage', 'Flooding', 'Roads', 'Streetlights', 'Other'] as const;
type Category = typeof CATEGORIES[number];

export default function ReportModal({ open, onClose }: Props) {
  const [step, setStep] = useState<Step>('form');
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<FormData>({
    title: '',
    category: '',
    municipality: '',
    barangay: '',
    reporter: '',
    description: '',
  });

  const [selectedMunicipality, setSelectedMunicipality] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const barangays = getBarangays(selectedMunicipality);

  /* ESC + TAB trap */
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();

      if (e.key === 'Tab') {
        const focusable = modalRef.current?.querySelectorAll(
          'button, input, select, textarea'
        ) as NodeListOf<HTMLElement>;

        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const updateFormData = useCallback((updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
    Object.keys(updates).forEach((key) => {
      setErrors(prev => ({ ...prev, [key]: '' }));
    });
  }, []);

  const validate = (data: FormData) => {
    const e: Record<string, string> = {};
    if (!data.title) e.title = 'Required';
    if (!data.category) e.category = 'Required';
    if (!data.municipality) e.municipality = 'Required';
    if (!data.barangay) e.barangay = 'Required';
    if (!data.reporter) e.reporter = 'Required';
    if (!data.description) e.description = 'Required';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errs = validate(formData);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);

    try {
      const newIssue: Issue = {
        id: `local_${Date.now()}`,
        title: formData.title,
        category: formData.category as Category,
        description: formData.description,
        barangay: `${formData.barangay}, ${formData.municipality}`,
        reporter: formData.reporter,
        date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        latitude: selectedLocation?.lat,
        longitude: selectedLocation?.lng,
      };

      addIssue(newIssue);

      await fetch('https://readdy.ai/api/form/d7crs345q56ra7tufc00', {
        method: 'POST',
        body: (() => {
          const fd = new FormData();
          fd.append('title', newIssue.title);
          fd.append('category', newIssue.category);
          fd.append('description', newIssue.description);
          fd.append('municipality', formData.municipality);
          fd.append('barangay', formData.barangay);
          fd.append('reporter', newIssue.reporter);

          if (selectedLocation) {
            fd.append('latitude', String(selectedLocation.lat));
            fd.append('longitude', String(selectedLocation.lng));
          }

          const file = fileRef.current?.files?.[0] || cameraRef.current?.files?.[0];
          if (file) fd.append('photo', file);

          return fd;
        })(),
      });

      setStep('success');
    } catch (err) {
      setApiError('Failed to submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep('form');
    setFormData({
      title: '',
      category: '',
      municipality: '',
      barangay: '',
      reporter: '',
      description: '',
    });
    setSelectedMunicipality('');
    setSelectedLocation(null);
    setErrors({});
    setApiError('');
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xl flex items-end md:items-center justify-center"
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="
          w-full md:max-w-2xl
          h-[92vh] md:h-auto md:max-h-[90vh]
          bg-white/80 backdrop-blur-2xl
          md:rounded-[28px] rounded-t-[28px]
          shadow-2xl border border-white/40
          overflow-hidden flex flex-col
        "
      >

        {/* HEADER */}
        <div className="px-6 py-5 flex justify-between items-center bg-white/60 backdrop-blur-xl border-b border-white/40">
          <div>
            <h2 className="text-lg font-semiàààbold text-gray-900">
              Report an Issue
            </h2>
            <p className="text-xs text-gray-500">
              Help improve your community
            </p>
          </div>

          <button
            onClick={handleClose}
className="w-10 h-10 rounded-full bg-black text-white hover:bg-gray-900 shadow flex items-center justify-center"          >
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

          {/* SUCCESS */}
          {step === 'success' ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                <i className="ri-checkbox-circle-fill text-5xl text-green-500" />
              </div>

              <h3 className="text-2xl font-semibold text-gray-900">
                Report Submitted
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Thank you for your report
              </p>

              <button
                onClick={handleClose}
                className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-[#E8533A] to-[#ff6a4d] text-white font-semibold shadow-lg"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              {apiError && (
                <div className="p-3 rounded-2xl bg-red-50 text-red-600 text-sm border border-red-100">
                  {apiError}
                </div>
              )}

              {/* CARD */}
              <div className="bg-white/70 border border-white/60 rounded-2xl p-5 space-y-4 shadow-sm">
                <input
                  placeholder="Issue Title"
                  value={formData.title}
                  onChange={(e) => updateFormData({ title: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#E8533A] outline-none"
                />

                <select
                  value={formData.category}
                  onChange={(e) => updateFormData({ category: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-200"
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map(c => (
                    <option key={c}>{c}</option>
                  ))}
                </select>

                <select
                  value={formData.municipality}
                  onChange={(e) => {
                    setSelectedMunicipality(e.target.value);
                    updateFormData({ municipality: e.target.value, barangay: '' });
                  }}
                  className="w-full p-3 rounded-xl border border-gray-200"
                >
                  <option value="">Municipality</option>
                  {MUNICIPALITY_NAMES.map(m => (
                    <option key={m}>{m}</option>
                  ))}
                </select>

                {selectedMunicipality && (
                  <select
                    value={formData.barangay}
                    onChange={(e) => updateFormData({ barangay: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-200"
                  >
                    <option value="">Barangay</option>
                    {barangays.map(b => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                )}

                <input
                  placeholder="Your Name"
                  value={formData.reporter}
                  onChange={(e) => updateFormData({ reporter: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-200"
                />

                <textarea
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) => updateFormData({ description: e.target.value })}
                  className="w-full p-3 rounded-xl border border-gray-200 h-28"
                />
              </div>

              {/* MAP */}
              <div className="rounded-2xl overflow-hidden border border-white/60 shadow-sm">
                <MapPicker
                  selectedLocation={selectedLocation}
                  onLocationSelect={(lat, lng) =>
                    setSelectedLocation({ lat, lng })
                  }
                  className="w-full h-56"
                />
              </div>

              {/* SUBMIT */}
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="
                  w-full py-4 rounded-2xl
                  bg-gradient-to-r from-[#E8533A] to-[#ff6a4d]
                  text-white font-semibold shadow-xl
                  active:scale-[0.98] transition
                "
              >
                {submitting ? 'Submitting...' : 'Submit Report'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}