import React, { useState } from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { Badge } from '../../components/ui/PremiumComponents';
import { 
  Star, Heart, MessageSquare, ShieldAlert, Sparkles, 
  Search, Filter, Calendar, ThumbsUp, Quote 
} from 'lucide-react';
import { 
  BarChart, Bar, Cell, XAxis, YAxis, ResponsiveContainer 
} from 'recharts';

export const ReviewsPage: React.FC = () => {
  const reviews = useRoadHeroStore((state) => state.reviews);
  
  const [search, setSearch] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState('all');

  // Compute metrics
  const totalCount = reviews.length + 842; // offset
  const avgRating = 4.75;
  const positiveCount = reviews.filter(r => r.sentiment === 'positive').length + 721;
  const neutralCount = reviews.filter(r => r.sentiment === 'neutral').length + 85;
  const negativeCount = reviews.filter(r => r.sentiment === 'negative').length + 36;

  // Filter reviews
  const filteredReviews = reviews.filter((rev) => {
    const matchesSearch = 
      rev.customerName.toLowerCase().includes(search.toLowerCase()) ||
      rev.comment.toLowerCase().includes(search.toLowerCase());
    
    const matchesSentiment = sentimentFilter === 'all' || rev.sentiment === sentimentFilter;
    return matchesSearch && matchesSentiment;
  });

  // Recharts ratings star distribution (5 stars down to 1)
  const starData = [
    { star: '5 Stars', count: 680, color: '#f59e0b' },
    { star: '4 Stars', count: 124, color: '#fbbf24' },
    { star: '3 Stars', count: 32, color: '#d97706' },
    { star: '2 Stars', count: 12, color: '#b45309' },
    { star: '1 Star', count: 8, color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Reputation & Reviews Management</h1>
        <p className="text-xs text-zinc-400 mt-1">Audit customer testimonials, satisfaction scores, and sentiment telemetry.</p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Average Rating Index</span>
            <Star className="w-5 h-5 fill-current text-yellow-500" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{avgRating} / 5.0</h3>
            <p className="text-[10px] text-zinc-500 mt-1">Aggregate across all Kolhapur jobs</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Total Customer Reviews</span>
            <MessageSquare className="w-5 h-5 text-brand-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{totalCount}</h3>
            <p className="text-[10px] text-emerald-400 mt-1 font-medium">+4 new feedback today</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Positive Sentiment</span>
            <Heart className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-emerald-400">
              {((positiveCount / totalCount) * 100).toFixed(0)}%
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1">{positiveCount} reviews tagged positive</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Negative Escalations</span>
            <ShieldAlert className="w-5 h-5 text-red-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-red-400">{negativeCount} cases</h3>
            <p className="text-[10px] text-zinc-500 mt-1">Requires immediate follow-up</p>
          </div>
        </div>
      </div>

      {/* Grid: Graph & Filter panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Star Rating distribution */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Rating Star Distribution</h2>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={starData} layout="vertical" margin={{ top: 0, right: 10, left: -25, bottom: 0 }}>
                <XAxis type="number" stroke="#52525b" fontSize={9} tickLine={false} />
                <YAxis dataKey="star" type="category" stroke="#52525b" fontSize={10} tickLine={false} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={12}>
                  {starData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment filters */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Sentiment Filter</h2>
            
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search reviews content..."
                className="w-full pl-9 pr-4 py-1.5 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-zinc-500 font-bold uppercase">Classification</label>
              <div className="flex flex-wrap gap-1.5">
                {['all', 'positive', 'neutral', 'negative'].map((sentiment) => (
                  <button
                    key={sentiment}
                    onClick={() => setSentimentFilter(sentiment)}
                    className={`px-3 py-1 rounded-xl text-[10px] font-bold transition-all uppercase ${
                      sentimentFilter === sentiment
                        ? 'bg-brand-500/10 text-brand-400 border border-brand-500/25'
                        : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {sentiment}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Feed list */}
      <div className="space-y-4">
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Customer Testimonials Feed</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReviews.length === 0 ? (
            <div className="col-span-2 py-12 text-center text-xs text-zinc-500">
              No matching reviews or sentiments in ledger.
            </div>
          ) : (
            filteredReviews.map((rev) => (
              <div key={rev.id} className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-white">{rev.customerName}</h4>
                      <span className="text-[9px] text-zinc-500 font-mono">TICKET {rev.requestId}</span>
                    </div>
                    
                    {/* Stars */}
                    <div className="flex items-center space-x-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'text-yellow-500 fill-current' : 'text-zinc-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <p className="text-[11px] text-zinc-300 italic leading-relaxed relative pl-4">
                    <Quote className="w-3 h-3 text-zinc-700 absolute left-0 top-0.5" />
                    {rev.comment}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-2.5 border-t border-white/5 text-[10px]">
                  <span className="text-zinc-500 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {new Date(rev.date).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  
                  <Badge variant={rev.sentiment === 'positive' ? 'completed' : rev.sentiment === 'neutral' ? 'pending' : 'failed'}>
                    {rev.sentiment.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
