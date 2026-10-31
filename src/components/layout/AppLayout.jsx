import React, { useState, useEffect } from 'react';
import { Sidebar, Header } from '@/components/layout';
import { Toast } from '@/components/common';
import { AddQuestionModal, QuestionTable } from '@/components/questions';
import { DashboardView } from '@/components/dashboard';
import { StatsView } from '@/components/stats';
import { SettingsView } from '@/components/settings';
import { useTrackerStore } from '@/store';

export const AppLayout = () => {
  const activeTab = useTrackerStore((state) => state.activeTab);
  const setSearchQuery = useTrackerStore((state) => state.setSearchQuery);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+K or Cmd+K: Focus search input
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]');
        if (searchInput) {
          searchInput.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenAdd = () => {
    setEditingQuestion(null);
    setIsAddModalOpen(true);
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setIsAddModalOpen(true);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-base text-text-primary">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Header */}
        <Header onOpenAddModal={handleOpenAdd} />

        {/* Scrollable Workspace Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-16">
          {activeTab === 'dashboard' && (
            <DashboardView onOpenAddModal={handleOpenAdd} />
          )}
          {activeTab === 'questions' && (
            <QuestionTable
              onOpenAddModal={handleOpenAdd}
              onEditQuestion={handleEditQuestion}
            />
          )}
          {activeTab === 'stats' && <StatsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Global Add / Edit Modal */}
      <AddQuestionModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingQuestion(null);
        }}
        initialData={editingQuestion}
      />

      {/* Global Toast */}
      <Toast />
    </div>
  );
};
