import { useEffect, useState, useMemo } from 'react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts'

// BOHOL REFERENCE DATA
const BOHOL_DATA = [
  { name: 'Alburquerque', barangays: ['Boctol','Cambuac Norte','Cambuac Sur','Candabong','Lawis','Looc','Lundag','Poblacion','Tan-awan','Toril'] },
  { name: 'Alicia', barangays: ['Angga-an','Cagwang','Canguha','Katipunan','Lagtangan','Linobaan','Magsaysay','Napo','Poblacion','San Isidro','San Vicente','Tan-awan'] },
  { name: 'Anda', barangays: ['Almeria','Bacong','Batuan','Bongbong','Candavid','Casica','Katipunan','Lintuan','Mabini','Poblacion','San Isidro','Suba','Talisay','Virgen'] },
  { name: 'Antequera', barangays: ['Angilan','Bantolinao','Bicahan','Bitaugan','Bungahan','Canlaas','Cansibao','Datag','Hagbuaya','Haguilanan','Hambongan','Ilaud','Lagtangan','Liboron','Lo-oc','Lungsoda-an','Magsaysay','Napo','Poblacion','Quinapon-an','Santo Rosario','Tabuan','Tagubaas','Tupsan','Yanaya'] },
  { name: 'Baclayon', barangays: ['Cambanac','Dasitam','Guiwanon','Landican','Laya','Libertad','Liboton','Mabini','Nausok','Odiong','Pagnitoan','Poblacion','Soom','Taguihon','Tanday'] },
  { name: 'Balilihan', barangays: ['Baucan Norte','Baucan Sur','Boctol','Boyog Norte','Boyog Proper','Boyog Sur','Cabad','Candumayao','Cansibao','Catmon','Cawayanan','Poblacion','San Isidro','San Roque','Santa Cruz','Tagustusan'] },
  { name: 'Batuan', barangays: ['Aloja','Banlasan','Bool','Buenavista','Cabacnitan','Cambuac','Canigaan','Manaba','Matabao','Poblacion Norte','Poblacion Sur','Sag','San Isidro','Taming'] },
  { name: 'Bien Unido', barangays: ['Bilangbilangan Dako','Bilangbilangan Gamay','Hingotanan East','Hingotanan West','Malinao','Mandawa','Maomawan','Marawis','Matabao','Nasingin','Panaytayon','Poblacion','San Jose','Tapon Norte','Tapon Sur'] },
  { name: 'Bilar', barangays: ['Bonifacio','Bugang Norte','Bugang Sur','Cabacnitan','Cambane','Can-omay','Cansibao','Causwagan Norte','Causwagan Sur','Cogon','Dagohoy','Owac','Poblacion','Ransang','Riverside','Tubod'] },
  { name: 'Buenavista', barangays: ['Anonang','Bayongan','Biabas','Bongbong','Bood','Buenavista','Cagongcagong','Cambuhat','Cambus-oc','Cangawa','Cantomugcad','Cantores','Cantuba','Catigbian','Clarin','Dagohoy','Hilotongan','Kahayag','Kinagbaan','Lintuan','Malinao','Matabao','Napo','Poblacion','Punta Cruz','Saguise','Taming','Taytay','Toril','Tupsan','Ubujan'] },
  { name: 'Calape', barangays: ['Abucayan Norte','Abucayan Sur','Anonang Norte','Anonang Sur','Banacon','Busao','Cabayugan','Cabudburan','Calunasan','Camias','Canguha','Catmonan','Desamparados','Lapon','Lapoyahan','Lombog','Mabini','Mandaug','Mantatao','Pondol','Poblacion','Salog','Tinangnan'] },
  { name: 'Candijay', barangays: ['Abihilan','Anoling','Boyo-an','Cadapdapan','Cambane','Can-uba','Canawa','Cangawa','Cantaongon','Cantumocad','Cogtong','La Union','Luan','Lungsoda-an','Mahangin','Malhiao','Manduyong','Mano','Pagahat','Panadtaran','Panas','Poblacion','San Isidro','Tambongan','Tawid','Tubod','Tugas'] },
  { name: 'Carmen', barangays: ['Cahayag','Cansumbol','Cogon','Danicop','Guadalupe','Liboron','Lower Becerril','Lugo','Mahayag','Mandaug','Maomawan','Marawis','Matin-ao','Poblacion Norte','Poblacion Sur','Saliducon','Soong','Taytay','Upper Becerril'] },
  { name: 'Catigbian', barangays: ['Alegria','Ambuan','Baang','Bagtic','Bongbong','Cambaol','Colonia','Daan Lungsod','Hagbuaya','Haguilanan Grande','Lagtangan','Libertad','Liboron','Lo-oc','Mahayag','Maitum','Mantasida','Poblacion','Rizal','Sinakayanan','Taytay'] },
  { name: 'Clarin', barangays: ['Bago','Bahan','Bongbong','Buacao','Buangan','Cabog','Caboy','Caluwasan','Candugao','Catmon','Cawayanan','Cogon','Danahao','Estaca','Lag-asan','Lungsoda-an','Mabini','Malinao','Manguiao','New Clarin','Owac','Poblacion','Putlongcam','San Isidro','Tawid','Tubod','Tugas','Ubujan'] },
  { name: 'Corella', barangays: ['Anislag','Canangca-an','Canapnapan','Cancatac','Pandol','Poblacion','Rosario','Sambog','Tanday'] },
  { name: 'Cortes', barangays: ['Anislag','Boctol','Buyog','Lagtangan','Lungsoda-an','Magsaysay','Poblacion Norte','Poblacion Sur','Tubod','Ubojan'] },
  { name: 'Dagohoy', barangays: ['Babag','Belis','Cagawasan','Cagba','Cagbungog','Cagmaba','Cagongcagong','Cagtabon','Cahayag','Caidiocan','Calangahan','Cambane','Cambuyo','Candelaria','Cansibao','Catigbian','Catugasan','Cogon','Datag','Fatima','Hagbuaya','Libertad','Mabini','Malinao','Poblacion','San Isidro','San Vicente','Tabok','Taming'] },
  { name: 'Danao', barangays: ['Bago','Balintawak','Bongbong','Cagawasan','Cagba','Cahayag','Cambanac','Cambane','Cansibao','Catmon','Cogon','Danicop','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Dauis', barangays: ['Biking','Bingag','Bool','Burgos','Catarman','Dao','Mariveles','Mayacabac','Poblacion','San Isidro','Songculan','Tabalong','Tinago','Totolan'] },
  { name: 'Dimiao', barangays: ['Abehilan','Bayog','Boctol','Bood','Buenavista','Cabagakian','Cabanbanan','Cadapdapan','Cagawasan','Cagba','Cahayag','Cambanac','Cambane','Cansibao','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Duero', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Can-upa','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Garcia Hernandez', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Getafe', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Guindulman', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Inabanga', barangays: ['Anonang Norte','Anonang Sur','Bagtic','Bao','Batasan','Bongbong','Bood','Busao','Cabog','Cagawasan','Cahayag','Cambanac','Cansibao','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Jagna', barangays: ['Alejawan','Angilan','Anonang','Ayagao','Bacong','Baluarte','Boctol','Bood','Bugho','Bunga','Cabunga-an','Calabacita','Caluwasan','Cambane','Can-uba','Canawa','Cangawa','Cantaongon','Cantumocad','Cogtong','La Union','Luan','Lungsoda-an','Mahangin','Malhiao','Manduyong','Mano','Pagahat','Panadtaran','Panas','Poblacion','San Isidro','Tambongan','Tawid','Tubod','Tugas'] },
  { name: 'Jetafe', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Lila', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Loay', barangays: ['Agape','Alegria','Bonbon','Bood','Bugho','Cabadiangan','Calunasan Sur','Candabong','Cogon','Datag','Hagbuaya','Libertad','Lungsoda-an','Magsaysay','Matabao','Napo','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Loboc', barangays: ['Agape','Alegria','Bonbon','Bood','Bugho','Cabadiangan','Calunasan Sur','Candabong','Cogon','Datag','Hagbuaya','Libertad','Lungsoda-an','Magsaysay','Matabao','Napo','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Loon', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Mabini', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Maribojoc', barangays: ['Agahay','Aliguay','Anislag','Bayacabac','Bood','Busao','Cabawan','Candavid','Dipatlong','Guiwanon','Jandig','Lagtangan','Lincod','Pagnitoan','Poblacion','Punta','Tinibgan','Toril'] },
  { name: 'Panglao', barangays: ['Bil-isan','Bolod','Danao','Doljo','Libaong','Looc','Lourdes','Poblacion','Tangnan','Tawala'] },
  { name: 'Pilar', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Pres. Carlos P. Garcia', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Sagbayan', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'San Isidro', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','Tabok','Taming','Tubod'] },
  { name: 'San Miguel', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Sevilla', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Sierra Bullones', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Sikatuna', barangays: ['Abucay Norte','Abucay Sur','Badiang','Cambuhat','Cambus-oc','Can-upa','Cansibao','Catmon','Hagbuaya','Libertad','Magsaysay','Poblacion','San Isidro','Tubod'] },
  { name: 'Tagbilaran City', barangays: ['Bool','Booy','Cabawan','Cogon','Dampas','Dao','Manga','Mansasa','Poblacion 1','Poblacion 2','Poblacion 3','San Isidro','Taloto','Ubujan'] },
  { name: 'Talibon', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Trinidad', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Tubigon', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Ubay', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
  { name: 'Valencia', barangays: ['Anonang','Boctol','Bood','Cagwang','Cambanac','Catmon','Cogon','Datag','Hagbuaya','Libertad','Magsaysay','Matabao','Poblacion','San Isidro','Tabok','Taming','Tubod'] },
];

interface Issue {
  id: string
  title: string
  description: string
  location: string
  status: 'Pending' | 'In Progress' | 'Resolved'
  category: string
  created_at: string
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)

  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [dateFilter, setDateFilter] = useState('30')
  const [munFilter, setMunFilter] = useState('All Municipalities')
  const [brgyFilter, setBrgyFilter] = useState('All Barangays')

  useEffect(() => {
    const fetchIssues = async () => {
      if (!user) return
      try {
        const { data, error } = await supabase
          .from('issues')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })

        if (error) throw error
        if (data) setIssues(data as Issue[])
      } catch (error) {
        console.error('Error fetching issues:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchIssues()
  }, [user])

  const filteredIssues = useMemo(() => {
    return issues.filter(issue => {
      const issueDate = new Date(issue.created_at);
      const now = new Date();
      const diffDays = (now.getTime() - issueDate.getTime()) / (1000 * 3600 * 24);

      const matchesStatus = statusFilter === 'All Statuses' || issue.status === statusFilter;
      
      const loc = (issue.location || "").toLowerCase();
      const matchesMun = munFilter === 'All Municipalities' || loc.includes(munFilter.toLowerCase());
      const matchesBrgy = brgyFilter === 'All Barangays' || loc.includes(brgyFilter.toLowerCase());
      
      let matchesDate = true;
      if (dateFilter !== 'all') {
        matchesDate = diffDays <= parseInt(dateFilter);
      }

      return matchesStatus && matchesMun && matchesBrgy && matchesDate;
    });
  }, [issues, statusFilter, dateFilter, munFilter, brgyFilter]);

  const availableBarangays = useMemo(() => {
    const municipality = BOHOL_DATA.find(m => m.name === munFilter);
    return municipality ? municipality.barangays : [];
  }, [munFilter]);

  const stats = useMemo(() => {
    const total = filteredIssues.length;
    const resolved = filteredIssues.filter(i => i.status === 'Resolved').length;
    const pending = filteredIssues.filter(i => i.status === 'Pending').length;
    const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;
    return { total, resolved, pending, rate };
  }, [filteredIssues]);

  const categoryData = useMemo(() => {
    const counts: any = {};
    filteredIssues.forEach(i => {
      const cat = i.category || 'General';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return Object.keys(counts).map(name => ({ name, value: counts[name] }));
  }, [filteredIssues]);

  const timelineData = useMemo(() => {
    const groups = filteredIssues.reduce((acc: any, i) => {
      const date = new Date(i.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});
    return Object.keys(groups).map(date => ({ date, count: groups[date] }));
  }, [filteredIssues]);

  const COLORS = ['#E8533A', '#059669', '#3B82F6', '#F59E0B', '#8B5CF6'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0E14] pt-24 pb-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HEADER & FILTERS */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-[Poppins]">Analytics Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Detailed metrics for <span className="text-[#E8533A] font-bold">{user?.email}</span></p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white dark:bg-[#1a1f2e] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-[#E8533A]"
            >
              <option>All Statuses</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <select 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="bg-white dark:bg-[#1a1f2e] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-[#E8533A]"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="all">All Time</option>
            </select>

            <select 
              value={munFilter}
              onChange={(e) => { setMunFilter(e.target.value); setBrgyFilter('All Barangays'); }}
              className="bg-white dark:bg-[#1a1f2e] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-[#E8533A]"
            >
              <option>All Municipalities</option>
              {BOHOL_DATA.map(mun => <option key={mun.name} value={mun.name}>{mun.name}</option>)}
            </select>

            <select 
              value={brgyFilter}
              onChange={(e) => setBrgyFilter(e.target.value)}
              disabled={munFilter === 'All Municipalities'}
              className="bg-white dark:bg-[#1a1f2e] border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-[#E8533A] disabled:opacity-50"
            >
              <option>All Barangays</option>
              {availableBarangays.map(brgy => <option key={brgy} value={brgy}>{brgy}</option>)}
            </select>
          </div>
        </div>

        {/* STATS OVERVIEW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Results Found" value={stats.total} icon="ri-filter-2-line" color="blue" />
          <StatCard title="Pending" value={stats.pending} icon="ri-time-line" color="orange" />
          <StatCard title="Resolved" value={stats.resolved} icon="ri-checkbox-circle-line" color="green" />
          <StatCard title="Completion" value={`${stats.rate}%`} icon="ri-pie-chart-line" color="purple" />
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white dark:bg-[#1a1f2e] p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="text-lg font-bold mb-6 dark:text-white text-gray-900">Filtered Trends</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E8533A" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#E8533A" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                  <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} stroke="#888888" />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} stroke="#888888" />
                  <Tooltip />
                  <Area type="monotone" dataKey="count" stroke="#E8533A" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1a1f2e] p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="text-lg font-bold mb-6 dark:text-white text-gray-900">Categories</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {categoryData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* DETAILED REPORTS LIST */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filtered Reports</h2>
            <span className="text-xs bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded-full text-gray-600 dark:text-gray-400 font-bold">
              {filteredIssues.length} total
            </span>
          </div>

          {loading ? (
            <div className="py-12 text-center text-gray-400 animate-pulse">Updating view...</div>
          ) : filteredIssues.length === 0 ? (
            <div className="bg-white dark:bg-[#1a1f2e] border border-gray-100 dark:border-gray-800 rounded-3xl p-12 text-center">
               <p className="text-gray-500 font-medium italic">No reports match your current filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIssues.map((issue) => (
                <div key={issue.id} className="bg-white dark:bg-[#1a1f2e] border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-[#E8533A]/50 transition-all flex flex-col h-full">
                  
                  {/* TOP ROW: STATUS & DATE */}
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-lg border ${getStatusColor(issue.status)}`}>
                      {issue.status}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      {new Date(issue.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>

                  {/* TITLE & CATEGORY */}
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">{issue.title}</h3>
                    <span className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded font-bold uppercase tracking-tight">
                      {issue.category || 'Uncategorized'}
                    </span>
                  </div>

                  {/* DESCRIPTION */}
                  <div className="flex-grow">
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-4 leading-relaxed">
                      {issue.description || 'No description provided.'}
                    </p>
                  </div>

                  {/* LOCATION FOOTER */}
                  <div className="pt-4 border-t border-gray-50 dark:border-gray-800 mt-auto flex items-start gap-2">
                    <i className="ri-map-pin-2-line text-[#E8533A] mt-0.5"></i>
                    <p className="text-xs text-gray-500 dark:text-gray-400 italic line-clamp-2">
                      {issue.location}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon, color }: any) {
  const colorMap: any = {
    blue: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20',
    orange: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20',
    green: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20',
    purple: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20',
  };
  return (
    <div className="bg-white dark:bg-[#1a1f2e] p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-5">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${colorMap[color]}`}>
        <i className={icon}></i>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{title}</p>
        <p className="text-2xl font-black text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}