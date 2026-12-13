import { useRef, useState } from 'react';
import { CenterMapSection } from './components/CenterMapSection';
import { CoursesSection } from './components/CoursesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MethodSection } from './components/MethodSection';
import { Navbar } from './components/Navbar';
import { RegistrationSection } from './components/RegistrationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { COURSES } from './data/centerData';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<string>(COURSES[0].formOptionValue);
  const [prefillNote, setPrefillNote] = useState<string>('');
  const [prefillSignal, setPrefillSignal] = useState<number>(0);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToRegistration = (courseValue?: string, note?: string) => {
    if (courseValue) {
      setSelectedCourse(courseValue);
      setPrefillNote(note ?? '');
      setPrefillSignal((prev) => prev + 1);
    }

    const section = document.getElementById('dang-ky');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onRegisterClick={() => scrollToRegistration()} />

      <main className="flex-1">
        <HeroSection onRegisterClick={() => scrollToRegistration()} />

        <CoursesSection
          onSelectCourse={(courseValue, note) => scrollToRegistration(courseValue, note)}
        />

        <MethodSection
          onApplyRecommendation={(courseValue, note) => scrollToRegistration(courseValue, note)}
        />

        <ReviewsSection />

        <CenterMapSection />

        <RegistrationSection
          selectedCourse={selectedCourse}
          prefillNote={prefillNote}
          prefillSignal={prefillSignal}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}
