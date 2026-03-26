'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

interface FormData {
  [fieldKey: string]: string;
}

interface AppState {
  isTeacher: boolean;
  toggleMode: () => void;
  progress: Record<number, boolean>;
  markComplete: (activityId: number) => void;
  getFormData: (activityId: number) => FormData;
  setFormField: (activityId: number, fieldKey: string, value: string) => void;
  selfAssessments: Record<number, Record<number, number>>;
  setSelfAssessment: (activityId: number, skillIndex: number, state: number) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isTeacher, setIsTeacher] = useState(false);
  const [progress, setProgress] = useState<Record<number, boolean>>({});
  const [formDataMap, setFormDataMap] = useState<Record<number, FormData>>({});
  const [selfAssessments, setSelfAssessments] = useState<Record<number, Record<number, number>>>({});

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem('sparkbee-progress');
      if (savedProgress) setProgress(JSON.parse(savedProgress));

      const savedForms = localStorage.getItem('sparkbee-forms');
      if (savedForms) setFormDataMap(JSON.parse(savedForms));

      const savedAssessments = localStorage.getItem('sparkbee-assessments');
      if (savedAssessments) setSelfAssessments(JSON.parse(savedAssessments));

      const savedMode = localStorage.getItem('sparkbee-mode');
      if (savedMode) setIsTeacher(savedMode === 'teacher');
    } catch (e) {
      console.warn('Failed to load from localStorage:', e);
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('sparkbee-progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('sparkbee-forms', JSON.stringify(formDataMap));
  }, [formDataMap]);

  useEffect(() => {
    localStorage.setItem('sparkbee-assessments', JSON.stringify(selfAssessments));
  }, [selfAssessments]);

  const toggleMode = useCallback(() => {
    setIsTeacher(prev => {
      const next = !prev;
      localStorage.setItem('sparkbee-mode', next ? 'teacher' : 'student');
      return next;
    });
  }, []);

  const markComplete = useCallback((activityId: number) => {
    setProgress(prev => ({ ...prev, [activityId]: true }));
  }, []);

  const getFormData = useCallback((activityId: number): FormData => {
    return formDataMap[activityId] || {};
  }, [formDataMap]);

  const setFormField = useCallback((activityId: number, fieldKey: string, value: string) => {
    setFormDataMap(prev => ({
      ...prev,
      [activityId]: { ...(prev[activityId] || {}), [fieldKey]: value }
    }));
  }, []);

  const setSelfAssessment = useCallback((activityId: number, skillIndex: number, state: number) => {
    setSelfAssessments(prev => ({
      ...prev,
      [activityId]: { ...(prev[activityId] || {}), [skillIndex]: state }
    }));
  }, []);

  return (
    <AppContext.Provider value={{
      isTeacher, toggleMode, progress, markComplete,
      getFormData, setFormField, selfAssessments, setSelfAssessment
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
