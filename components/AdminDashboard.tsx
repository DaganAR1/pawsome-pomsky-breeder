
import React, { useState } from 'react';
import { Puppy, BlogPost } from '../types';
import { SITE_ASSETS } from '../constants';

interface AdminDashboardProps {
  puppies: Puppy[];
  setPuppies: React.Dispatch<React.SetStateAction<Puppy[]>>;
  blogPosts: BlogPost[];
  setBlogPosts: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  onBackToHome: () => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  puppies, setPuppies, 
  blogPosts, setBlogPosts,
  onBackToHome, onLogout 
}) => {
  const [activeTab, setActiveTab] = useState<'puppies' | 'articles'>('puppies');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [puppyFormData, setPuppyFormData] = useState<Partial<Puppy>>({});
  const [articleFormData, setArticleFormData] = useState<Partial<BlogPost>>({});

  // Puppy Handlers
  const startPuppyEdit = (puppy: Puppy) => {
    setEditingId(puppy.id);
    setPuppyFormData(puppy);
  };

  const startNewPuppy = () => {
    setEditingId('new_puppy');
    setPuppyFormData({
      name: '',
      gender: 'Female',
      age: '8 Weeks',
      status: 'Available',
      image: SITE_ASSETS.puppies.defaultNew,
      description: '',
      coatColor: '',
      eyeColor: '',
      weight: ''
    });
  };

  const savePuppy = () => {
    if (editingId === 'new_puppy') {
      const newPuppy = { ...puppyFormData, id: Date.now().toString() } as Puppy;
      setPuppies(prev => [...prev, newPuppy]);
    } else {
      setPuppies(prev => prev.map(p => p.id === editingId ? { ...p, ...puppyFormData } as Puppy : p));
    }
    cancelEdit();
  };

  const deletePuppy = (id: string) => {
    if (window.confirm('Are you sure you want to remove this puppy?')) {
      setPuppies(prev => prev.filter(p => p.id !== id));
    }
  };

  // Article Handlers
  const startArticleEdit = (post: BlogPost) => {
    setEditingId(post.id);
    setArticleFormData(post);
  };

  const startNewArticle = () => {
    setEditingId('new_article');
    setArticleFormData({
      title: '',
      excerpt: '',
      author: '',
      category: 'News',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      image: SITE_ASSETS.blogs.defaultNew,
      content: ['']
    });
  };

  const saveArticle = () => {
    if (editingId === 'new_article') {
      const newArticle = { ...articleFormData, id: `b${Date.now()}` } as BlogPost;
      setBlogPosts(prev => [newArticle, ...prev]);
    } else {
      setBlogPosts(prev => prev.map(p => p.id === editingId ? { ...p, ...articleFormData } as BlogPost : p));
    }
    cancelEdit();
  };

  const deleteArticle = (id: string) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      setBlogPosts(prev => prev.filter(p => p.id !== id));
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setPuppyFormData({});
    setArticleFormData({});
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Portal Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-teal-900 uppercase tracking-tight">Breeder Portal</h1>
            <p className="text-slate-500 font-medium">Command center for your Pawsome Pomsky digital presence.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onBackToHome}
              className="px-6 py-3 bg-white text-slate-600 rounded-xl font-bold shadow-sm hover:bg-slate-50 transition-colors"
            >
              Exit Portal
            </button>
            <button 
              onClick={onLogout}
              className="px-6 py-3 bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold shadow-sm hover:bg-red-100 transition-colors flex items-center gap-2"
            >
              Lock Portal
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-200 p-1 rounded-2xl mb-8 w-fit shadow-inner">
          <button 
            onClick={() => setActiveTab('puppies')}
            className={`px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${activeTab === 'puppies' ? 'bg-white text-teal-600 shadow-md' : 'text-slate-500 hover:text-teal-600'}`}
          >
            Manage Puppies
          </button>
          <button 
            onClick={() => setActiveTab('articles')}
            className={`px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${activeTab === 'articles' ? 'bg-white text-teal-600 shadow-md' : 'text-slate-500 hover:text-teal-600'}`}
          >
            Manage Articles
          </button>
        </div>

        {/* Action Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
            {activeTab === 'puppies' ? 'Active Puppy Listings' : 'Blog Publications'}
          </h2>
          <button 
            onClick={activeTab === 'puppies' ? startNewPuppy : startNewArticle}
            className="px-6 py-3 bg-teal-600 text-white rounded-xl font-bold shadow-lg hover:bg-teal-500 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add {activeTab === 'puppies' ? 'Puppy' : 'Article'}
          </button>
        </div>

        {/* Puppy Modal */}
        {editingId && activeTab === 'puppies' && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={cancelEdit}></div>
            <div className="relative bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in duration-200">
              <div className="p-8 border-b border-slate-100 bg-teal-50">
                <h2 className="text-2xl font-black text-teal-900">
                  {editingId === 'new_puppy' ? 'Add New Puppy' : `Edit ${puppyFormData.name}`}
                </h2>
              </div>
              <div className="p-8 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Name</label>
                    <input className="w-full p-3 bg-slate-50 border rounded-xl" value={puppyFormData.name || ''} onChange={e => setPuppyFormData({...puppyFormData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Status</label>
                    <select className="w-full p-3 bg-slate-50 border rounded-xl" value={puppyFormData.status || 'Available'} onChange={e => setPuppyFormData({...puppyFormData, status: e.target.value as any})}>
                      <option value="Available">Available</option>
                      <option value="Reserved">Reserved</option>
                      <option value="Adopted">Adopted</option>
                    </select>
                  </div>
                </div>
                {/* ... existing puppy fields ... */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Gender</label>
                    <select className="w-full p-3 bg-slate-50 border rounded-xl" value={puppyFormData.gender || 'Female'} onChange={e => setPuppyFormData({...puppyFormData, gender: e.target.value as any})}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Age</label>
                    <input className="w-full p-3 bg-slate-50 border rounded-xl" value={puppyFormData.age || ''} onChange={e => setPuppyFormData({...puppyFormData, age: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Weight</label>
                    <input className="w-full p-3 bg-slate-50 border rounded-xl" value={puppyFormData.weight || ''} onChange={e => setPuppyFormData({...puppyFormData, weight: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-1">Image URL</label>
                  <input className="w-full p-3 bg-slate-50 border rounded-xl" value={puppyFormData.image || ''} onChange={e => setPuppyFormData({...puppyFormData, image: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-1">Description</label>
                  <textarea className="w-full p-3 bg-slate-50 border rounded-xl h-24" value={puppyFormData.description || ''} onChange={e => setPuppyFormData({...puppyFormData, description: e.target.value})} />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-3">
                <button onClick={cancelEdit} className="px-6 py-2 font-bold text-slate-500">Cancel</button>
                <button onClick={savePuppy} className="px-8 py-2 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-500 transition-colors">Save Puppy</button>
              </div>
            </div>
          </div>
        )}

        {/* Article Modal */}
        {editingId && activeTab === 'articles' && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={cancelEdit}></div>
            <div className="relative bg-white w-full max-w-3xl rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in duration-200">
              <div className="p-8 border-b border-slate-100 bg-teal-50">
                <h2 className="text-2xl font-black text-teal-900">
                  {editingId === 'new_article' ? 'Draft New Article' : `Edit Article`}
                </h2>
              </div>
              <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Article Title</label>
                  <input className="w-full px-6 py-4 bg-slate-50 border rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none font-bold" value={articleFormData.title || ''} onChange={e => setArticleFormData({...articleFormData, title: e.target.value})} placeholder="Catchy headline..." />
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Category</label>
                    <select className="w-full px-6 py-4 bg-slate-50 border rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none" value={articleFormData.category || 'News'} onChange={e => setArticleFormData({...articleFormData, category: e.target.value as any})}>
                      <option value="Health">Health</option>
                      <option value="Training">Training</option>
                      <option value="News">News</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Author Name</label>
                    <input className="w-full px-6 py-4 bg-slate-50 border rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none" value={articleFormData.author || ''} onChange={e => setArticleFormData({...articleFormData, author: e.target.value})} placeholder="Your Name" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Excerpt (Brief Summary)</label>
                  <textarea rows={2} className="w-full px-6 py-4 bg-slate-50 border rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none" value={articleFormData.excerpt || ''} onChange={e => setArticleFormData({...articleFormData, excerpt: e.target.value})} placeholder="One or two sentences to hook the reader..." />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Article Content (Separate paragraphs with new lines)</label>
                  <textarea rows={8} className="w-full px-6 py-4 bg-slate-50 border rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none leading-relaxed" value={(articleFormData.content || []).join('\n\n')} onChange={e => setArticleFormData({...articleFormData, content: e.target.value.split('\n\n').filter(p => p.trim() !== '')})} placeholder="Tell your story here..." />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Header Image URL</label>
                  <input className="w-full px-6 py-4 bg-slate-50 border rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none" value={articleFormData.image || ''} onChange={e => setArticleFormData({...articleFormData, image: e.target.value})} placeholder="https://..." />
                </div>
              </div>
              <div className="p-8 bg-slate-50 flex justify-end gap-4 border-t border-slate-100">
                <button onClick={cancelEdit} className="px-6 py-2 font-bold text-slate-400 hover:text-slate-600">Discard</button>
                <button onClick={saveArticle} className="px-10 py-3 bg-teal-600 text-white font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-teal-500 transition-all shadow-xl shadow-teal-600/20">Publish Article</button>
              </div>
            </div>
          </div>
        )}

        {/* List Views */}
        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-6 text-xs font-black uppercase text-slate-400 tracking-widest">
                  {activeTab === 'puppies' ? 'Puppy' : 'Article'}
                </th>
                <th className="px-8 py-6 text-xs font-black uppercase text-slate-400 tracking-widest">
                  {activeTab === 'puppies' ? 'Attributes' : 'Category/Author'}
                </th>
                <th className="px-8 py-6 text-xs font-black uppercase text-slate-400 tracking-widest">
                  {activeTab === 'puppies' ? 'Status' : 'Date'}
                </th>
                <th className="px-8 py-6 text-xs font-black uppercase text-slate-400 tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeTab === 'puppies' ? (
                puppies.map(puppy => (
                  <tr key={puppy.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <img src={puppy.image} className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                        <div>
                          <p className="font-black text-slate-900 text-lg">{puppy.name}</p>
                          <p className="text-sm text-slate-500 line-clamp-1">{puppy.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-700">{puppy.gender} • {puppy.age}</p>
                        <p className="text-xs text-slate-400 font-medium">{puppy.coatColor || 'Not set'}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        puppy.status === 'Available' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                      }`}>
                        {puppy.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => startPuppyEdit(puppy)} className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-teal-600 hover:text-white transition-all"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                        <button onClick={() => deletePuppy(puppy.id)} className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                blogPosts.map(post => (
                  <tr key={post.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <img src={post.image} className="w-20 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                        <div>
                          <p className="font-black text-slate-900 text-lg leading-tight">{post.title}</p>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-1">{post.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="text-sm font-black text-teal-600 uppercase tracking-widest">{post.category}</p>
                        <p className="text-xs text-slate-500 font-medium">By {post.author}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
                      {post.date}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => startArticleEdit(post)} className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-teal-600 hover:text-white transition-all"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                        <button onClick={() => deleteArticle(post.id)} className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {((activeTab === 'puppies' && puppies.length === 0) || (activeTab === 'articles' && blogPosts.length === 0)) && (
            <div className="py-24 text-center">
              <p className="text-slate-400 font-bold">Nothing here yet. Time to create something beautiful!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
