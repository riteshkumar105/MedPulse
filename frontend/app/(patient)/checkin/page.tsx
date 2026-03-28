'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import { analyzeSymptoms } from '../../../lib/api';

export default function CheckinPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [textInput, setTextInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [result, setResult] = useState<any>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        submitAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setErrorText("");
      setResult(null);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setErrorText("Could not access microphone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const submitAudio = async (blob: Blob) => {
    setIsAnalyzing(true);
    setErrorText("");
    try {
      const data = await analyzeSymptoms(blob, true);
      setResult(data);
    } catch (err: any) {
      setErrorText(err.message || "Failed to analyze symptoms.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTextAnalyze = async () => {
    if (!textInput.trim()) return;
    setIsAnalyzing(true);
    setErrorText("");
    setResult(null);
    try {
      const data = await analyzeSymptoms(textInput, false);
      setResult(data);
    } catch (err: any) {
      setErrorText(err.message || "Failed to analyze symptoms.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      <Navbar title="MedPulse" />
      <main className="flex-grow flex flex-col items-center px-6 pt-24 pb-32 max-w-2xl mx-auto w-full">
        {/* Header Section */}
        <section className="w-full mb-10 text-center">
          <h2 className="font-headline font-extrabold text-3xl tracking-tight text-on-surface mb-2">Symptom Check-in</h2>
          <p className="text-on-surface-variant body-lg">How are you feeling right now? Speak or type your observations.</p>
        </section>

        {/* Bento Layout for Inputs */}
        <div className="w-full grid grid-cols-1 gap-6">
          {/* Voice Input Card */}
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_12px_40px_rgba(25,28,33,0.06)] flex flex-col items-center justify-center space-y-8">
            <div className="flex items-center justify-between w-full mb-2">
              <span className="text-xs font-label font-medium uppercase tracking-widest text-on-surface-variant">Voice Recording</span>
              <div className="flex items-center gap-2 px-3 py-1 bg-secondary-container rounded-full text-on-secondary-container">
                <span className="text-[10px] font-bold">EN / HI</span>
                <span className="material-symbols-outlined text-sm">translate</span>
              </div>
            </div>

            <button 
              className={`relative group active:scale-90 transition-transform duration-200 ${isRecording ? 'animate-pulse' : ''}`}
              onClick={toggleRecording}
              disabled={isAnalyzing}
            >
              <div className="absolute inset-0 bg-primary-container blur-2xl opacity-20 rounded-full group-hover:opacity-40 transition-opacity"></div>
              <div className={`relative w-24 h-24 rounded-full flex items-center justify-center shadow-lg ${isRecording ? 'bg-error text-white' : 'bg-gradient-to-br from-primary to-primary-container'}`}>
                <span className="material-symbols-outlined text-white text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {isRecording ? 'stop' : 'mic'}
                </span>
              </div>
            </button>

            {/* Audio Waveform */}
            <div className={`flex items-end justify-center gap-1 h-8 w-full ${isRecording ? 'opacity-100' : 'opacity-40'}`}>
              <div className="waveform-bar w-1 bg-primary rounded-full transition-all" style={{ animationDelay: "0.1s" }}></div>
              <div className="waveform-bar w-1 bg-primary rounded-full transition-all" style={{ animationDelay: "0.3s" }}></div>
              <div className="waveform-bar w-1 bg-primary rounded-full transition-all" style={{ animationDelay: "0.2s" }}></div>
              <div className="waveform-bar w-1 bg-primary rounded-full transition-all" style={{ animationDelay: "0.5s" }}></div>
              <div className="waveform-bar w-1 bg-primary rounded-full transition-all" style={{ animationDelay: "0.4s" }}></div>
              <div className="waveform-bar w-1 bg-primary rounded-full transition-all" style={{ animationDelay: "0.6s" }}></div>
              <div className="waveform-bar w-1 bg-primary rounded-full transition-all" style={{ animationDelay: "0.2s" }}></div>
            </div>
            <p className="text-sm font-medium text-primary tracking-wide">
              {isRecording ? 'Listening...' : 'Tap to start speaking'}
            </p>
          </div>

          {/* Text Input Card */}
          <div className="bg-surface-container-low rounded-xl p-6 flex flex-col space-y-4">
            <div className="flex items-center gap-2 text-on-surface-variant mb-1">
              <span className="material-symbols-outlined text-lg">edit_note</span>
              <span className="text-sm font-label font-semibold">Describe manually</span>
            </div>
            <textarea 
              className="w-full min-h-[140px] bg-surface-container-highest border-none rounded-lg p-4 font-body text-on-surface placeholder:text-on-surface-variant/50 focus:ring-0 focus:bg-surface-container-lowest transition-colors resize-none disabled:opacity-50" 
              placeholder="e.g. Sharp pain in the lower back for 2 hours, mild headache..."
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              disabled={isAnalyzing || isRecording}
            />
            <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg">
              <span className="material-symbols-outlined text-primary text-sm">info</span>
              <p className="text-[11px] leading-snug text-on-surface-variant italic">Note: Text in Hindi will be automatically translated for analysis.</p>
            </div>
          </div>

          {/* Analyze CTA */}
          <div className="pt-4">
            <button 
              className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-headline font-bold text-lg rounded-xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleTextAnalyze}
              disabled={isAnalyzing || isRecording || !textInput.trim()}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Symptoms'}
            </button>
          </div>
          
          {errorText && (
            <div className="bg-error-container text-on-error-container p-4 rounded-xl mt-4 flex items-center gap-3">
              <span className="material-symbols-outlined">error</span>
              <p className="text-sm font-medium">{errorText}</p>
            </div>
          )}

          {result && (
            <div className="bg-tertiary-fixed text-on-tertiary-fixed p-6 rounded-xl mt-4 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined">check_circle</span>
                <h3 className="font-headline font-bold text-xl">Analysis Complete</h3>
              </div>
              <div className="bg-white/40 p-4 rounded-lg">
                <h4 className="font-bold text-sm mb-2 opacity-80 uppercase tracking-wider">Symptoms Detected:</h4>
                <div className="flex flex-wrap gap-2">
                  {result.symptoms && result.symptoms.length > 0 ? (
                    result.symptoms.map((symptom: any, idx: number) => (
                      <span key={idx} className="bg-white/60 px-3 py-1 rounded-full text-sm font-medium">
                        {symptom.name} {symptom.severity ? `(${symptom.severity})` : ''}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm italic">No specific symptoms extracted.</span>
                  )}
                </div>
              </div>
              <div className="text-sm italic opacity-80 pt-2 border-t border-black/10">
                "{result.transcript}"
              </div>
              <Link href="/insights" className="block text-center w-full py-3 bg-tertiary text-on-tertiary font-bold rounded-lg mt-4 shadow hover:brightness-110 transition-all">
                View Full Insights
              </Link>
            </div>
          )}
        </div>

        <section className="mt-12 w-full grid grid-cols-2 gap-4">
          <div className="bg-surface-container p-5 rounded-xl flex flex-col justify-between">
            <span className="material-symbols-outlined text-primary mb-3" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
            <div>
              <h4 className="font-headline font-bold text-on-surface text-sm">Privacy First</h4>
              <p className="text-[10px] text-on-surface-variant leading-tight">Your health data is encrypted and secure.</p>
            </div>
          </div>
          <div className="bg-surface-container p-5 rounded-xl flex flex-col justify-between">
            <span className="material-symbols-outlined text-primary mb-3">history</span>
            <div>
              <h4 className="font-headline font-bold text-on-surface text-sm">Review Logs</h4>
              <p className="text-[10px] text-on-surface-variant leading-tight">Compare this check-in with your last update.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-t border-[#c2c6d4]/15 shadow-[0_-12px_40px_rgba(25,28,33,0.06)] rounded-t-[1.5rem]">
        <Link href="/dashboard" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] transition-colors">
          <span className="material-symbols-outlined">home</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Home</span>
        </Link>
        <Link href="/checkin" className="flex flex-col items-center justify-center text-[#005EB8] dark:text-blue-300 bg-[#cbe6ff] dark:bg-blue-900/40 rounded-xl px-4 py-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Check-in</span>
        </Link>
        <Link href="/insights" className="flex flex-col items-center justify-center text-[#424752] dark:text-slate-500 px-4 py-1 hover:text-[#005EB8] transition-colors">
          <span className="material-symbols-outlined">trending_up</span>
          <span className="font-['Inter'] font-medium text-[11px] uppercase tracking-wider mt-1">Trends</span>
        </Link>
      </nav>
    </>
  );
}
