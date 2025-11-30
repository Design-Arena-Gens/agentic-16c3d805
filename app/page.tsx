'use client';

import { useState } from 'react';
import { BookOpen, Sparkles, Image, FileText, Loader2, Download } from 'lucide-react';

type ContentType = 'lesson-plan' | 'story' | 'visual-story' | 'ebook';

interface GeneratedContent {
  type: ContentType;
  content: string;
  images?: string[];
  title?: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<ContentType>('lesson-plan');
  const [prompt, setPrompt] = useState('');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: activeTab, prompt }),
      });

      const data = await response.json();
      setGeneratedContent(data);
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Failed to generate content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: 'lesson-plan', name: 'Creative Lessons', icon: FileText, color: 'bg-blue-500' },
    { id: 'story', name: 'Stories', icon: BookOpen, color: 'bg-purple-500' },
    { id: 'visual-story', name: 'Visual Stories', icon: Image, color: 'bg-pink-500' },
    { id: 'ebook', name: 'Kids Ebook', icon: Sparkles, color: 'bg-orange-500' },
  ];

  const placeholders = {
    'lesson-plan': 'E.g., Create a lesson plan for teaching fractions to Class 4 students using everyday examples like sharing food',
    'story': 'E.g., Write a moral story about honesty for Class 2 students featuring Indian cultural elements',
    'visual-story': 'E.g., Create a visual story about water cycle for Class 3 with colorful illustrations',
    'ebook': 'E.g., Generate a short ebook about alphabet learning with animals for kindergarten students',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-orange-400 to-pink-500 p-3 rounded-xl shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Teacher AI Agent</h1>
              <p className="text-sm text-gray-600">Creative Content for Primary Teachers in India</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ContentType)}
                className={`p-4 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-white shadow-lg scale-105 border-2 border-orange-300'
                    : 'bg-white/60 hover:bg-white shadow hover:shadow-md'
                }`}
              >
                <div className={`${tab.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm font-semibold text-gray-800 text-center">{tab.name}</p>
              </button>
            );
          })}
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Describe what you want to create:
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={placeholders[activeTab]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            rows={4}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="mt-4 w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-orange-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Content
              </>
            )}
          </button>
        </div>

        {/* Generated Content */}
        {generatedContent && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {generatedContent.title || 'Generated Content'}
              </h2>
              <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>

            {generatedContent.images && generatedContent.images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {generatedContent.images.map((img, idx) => (
                  <div key={idx} className="rounded-lg overflow-hidden border-2 border-gray-200">
                    <img src={img} alt={`Generated image ${idx + 1}`} className="w-full h-auto" />
                  </div>
                ))}
              </div>
            )}

            <div className="prose max-w-none">
              <div
                className="text-gray-700 whitespace-pre-wrap leading-relaxed"
                dangerouslySetInnerHTML={{ __html: generatedContent.content.replace(/\n/g, '<br />') }}
              />
            </div>
          </div>
        )}

        {/* Features Section */}
        {!generatedContent && (
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">Creative Lesson Plans</h3>
              <p className="text-gray-600 text-sm">
                Generate engaging lesson plans tailored to Indian curriculum with interactive activities and real-world examples.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">Educational Stories</h3>
              <p className="text-gray-600 text-sm">
                Create moral and educational stories featuring Indian culture, festivals, and values for different age groups.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="bg-pink-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Image className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">Visual Stories</h3>
              <p className="text-gray-600 text-sm">
                AI-powered visual storytelling with colorful illustrations to make learning fun and engaging for young minds.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">Kids Ebooks</h3>
              <p className="text-gray-600 text-sm">
                Complete ebooks with chapters, illustrations, and activities designed specifically for primary school students.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            Empowering Teachers, Inspiring Students - Made for Indian Primary Education
          </p>
        </div>
      </footer>
    </div>
  );
}
