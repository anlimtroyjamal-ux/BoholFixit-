import { createIssue } from '@/services/issuesService'
import { useAuth } from '@/context/AuthContext'
import { useState, useRef, useEffect } from 'react'
import MapPicker from '@/components/feature/MapPicker'
import { MUNICIPALITY_NAMES, getBarangays } from '@/mocks/boholData'

type Category =
  | 'Garbage'
  | 'Flooding'
  | 'Roads'
  | 'Streetlights'
  | 'Other'

const categories: Category[] = [
  'Garbage',
  'Flooding',
  'Roads',
  'Streetlights',
  'Other',
]

const categoryIcons: Record<Category, string> = {
  Garbage: 'ri-delete-bin-line',
  Flooding: 'ri-flood-line',
  Roads: 'ri-road-map-line',
  Streetlights: 'ri-lightbulb-line',
  Other: 'ri-alert-line',
}

export default function ReportPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | ''>('')
  const [selectedMunicipality, setSelectedMunicipality] = useState('')
  const [selectedBarangays, setSelectedBarangays] = useState<string[]>([])
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number
    lng: number
  } | null>(null)

  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [charCount, setCharCount] = useState(0)

  const fileRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const photoUrlRef = useRef<string | undefined>(undefined)

  const { user } = useAuth()

  // Update barangays dynamically
  useEffect(() => {
    if (selectedMunicipality) {
      setSelectedBarangays(getBarangays(selectedMunicipality))
    } else {
      setSelectedBarangays([])
    }
  }, [selectedMunicipality])

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPhotoFile(file)
      const reader = new FileReader()
      reader.onload = (ev) =>
        setPhotoPreview(ev.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const locationStr = formData.get('location') as string
    const barangay = formData.get('barangay') as string
    const reporter_name = formData.get('reporter_name') as string
    const email = formData.get('email') as string

    if (
      !selectedCategory ||
      !selectedMunicipality ||
      !title ||
      !description ||
      !locationStr ||
      !barangay ||
      !reporter_name
    ) {
      alert('Please fill all required fields (*)')
      return
    }

    setSubmitting(true)

    photoUrlRef.current = photoFile
      ? URL.createObjectURL(photoFile)
      : photoPreview || undefined

    try {
      await createIssue({
        title,
        category: selectedCategory,
        description,
        barangay: `${barangay}, ${selectedMunicipality}`,
        reporter: reporter_name,
        email: email || undefined,
        user_id: user?.id || null, // ✅ Now explicitly handles guests
        latitude: selectedLocation?.lat,
        longitude: selectedLocation?.lng,
        photo: photoUrlRef.current,
        status: 'Pending',
      })

      setSubmitted(true)
    } catch (error: any) {
      console.error(error)
      alert('Something went wrong: ' + error.message)
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current)
      photoUrlRef.current = undefined
    }

    setSubmitted(false)
    setSelectedCategory('')
    setSelectedMunicipality('')
    setSelectedBarangays([])
    setPhotoPreview(null)
    setPhotoFile(null)
    setCharCount(0)
    setSelectedLocation(null)
    formRef.current?.reset()
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-gray-900 flex items-center justify-center p-4 sm:p-6">
        <div className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl border border-white/50 dark:border-slate-700/50 max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <i className="ri-check-line text-2xl text-emerald-500 dark:text-emerald-400"></i>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-3">
            Report Submitted!
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
            Your report has been saved successfully.
          </p>
          <div className="space-y-3">
            <a
              href="/issues"
              className="block w-full bg-[#E8533A] text-white font-semibold py-3 rounded-xl shadow-lg"
            >
              View Issues
            </a>
            <button
              onClick={resetForm}
              className="w-full border-2 border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-semibold py-2.5 rounded-xl"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">
            Report an Issue
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Help improve our community
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-5 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl border border-white/50 dark:border-slate-700/50"
        >
          {/* CATEGORY */}
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-800 dark:text-slate-200 mb-3">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
              Category *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${
                    selectedCategory === cat
                      ? 'bg-red-500 border-red-500 text-white shadow-lg scale-105'
                      : 'border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 text-gray-800 dark:text-slate-200'
                  }`}
                >
                  <i className={`${categoryIcons[cat]} text-xl`} />
                  <span className="font-semibold text-[10px] uppercase tracking-wider">{cat}</span>
                </button>
              ))}
            </div>
          </div>

          {/* TITLE */}
          <div>
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Title *</label>
            <input
              name="title"
              placeholder="e.g. Broken streetlight"
              required
              className="w-full border-2 border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 p-3 rounded-xl focus:border-red-500 outline-none transition-all text-sm"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Description *</label>
            <textarea
              name="description"
              placeholder="Describe the issue..."
              required
              rows={3}
              maxLength={500}
              onChange={(e) => setCharCount(e.target.value.length)}
              className="w-full border-2 border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 p-3 rounded-xl focus:border-red-500 outline-none transition-all text-sm"
            />
            <p className="text-right text-[10px] text-gray-500 mt-1">{charCount}/500</p>
          </div>

          {/* LOCATION & MUNICIPALITY */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Street / Landmark *</label>
              <input
                name="location"
                placeholder="e.g. Rizal St."
                required
                className="w-full border-2 border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 p-3 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Municipality *</label>
              <select
                value={selectedMunicipality}
                onChange={(e) => setSelectedMunicipality(e.target.value)}
                required
                className="w-full border-2 border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 p-3 rounded-xl text-sm appearance-none"
              >
                <option value="">Select</option>
                {MUNICIPALITY_NAMES.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Barangay *</label>
              <select
                name="barangay"
                required
                className="w-full border-2 border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 p-3 rounded-xl text-sm appearance-none"
              >
                <option value="">Select</option>
                {selectedBarangays.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>

          {/* MAP */}
          <div>
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Pin Location</label>
            <MapPicker
              selectedLocation={selectedLocation}
              onLocationSelect={(lat, lng) => setSelectedLocation({ lat, lng })}
            />
          </div>

          {/* PHOTO */}
          <div>
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Photo (Optional)</label>
            <div 
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-xl p-4 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700/30 transition-all"
            >
              <input type="file" ref={fileRef} onChange={handlePhoto} accept="image/*" className="hidden" />
              <i className="ri-camera-line text-2xl text-gray-400" />
              <p className="text-xs text-gray-500 mt-1">{photoPreview ? "Change Photo" : "Upload Photo"}</p>
              {photoPreview && <img src={photoPreview} className="mt-2 h-20 mx-auto rounded-lg object-cover" />}
            </div>
          </div>

          {/* REPORTER INFO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t dark:border-slate-700">
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Your Name *</label>
              <input
                name="reporter_name"
                defaultValue={user?.user_metadata?.full_name || ""}
                placeholder="Full name"
                required
                className="w-full border-2 border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 p-3 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Email (Optional)</label>
              <input
                name="email"
                type="email"
                defaultValue={user?.email || ""}
                placeholder="you@example.com"
                className="w-full border-2 border-gray-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 p-3 rounded-xl text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#E8533A] hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {submitting ? <i className="ri-loader-4-line animate-spin" /> : <i className="ri-send-plane-fill" />}
            {submitting ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      </div>
    </div>
  )
}