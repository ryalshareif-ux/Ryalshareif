import { useState, type ChangeEvent, type FormEvent } from 'react';
import { RotateCcw, Save, Trash2, Upload, X } from 'lucide-react';
import { DEFAULT_LESSON_CONFIG } from '../game/content';
import type { LessonConfig } from '../game/types';

interface CustomizerModalProps {
  config: LessonConfig;
  onSave: (nextConfig: LessonConfig) => void;
  onClose: () => void;
}

export function CustomizerModal({ config, onSave, onClose }: CustomizerModalProps) {
  const [draft, setDraft] = useState<LessonConfig>({ ...config });
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('يرجى اختيار ملف صورة صالح (PNG أو JPG).');
      return;
    }
    if (file.size > 1024 * 1024) {
      setUploadError('حجم الصورة كبير جدًا؛ يُفضّل أن يكون أقل من ١ ميجابايت.');
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, customLogoDataUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="game-panel-3d rounded-[2rem] w-full max-w-xl p-6 sm:p-7 space-y-5 my-auto">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="customizer-title" className="font-display text-2xl font-black text-slate-900">
              تخصيص بيانات الدرس والمدرسة
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5">
              عدّل بيانات الدرس أو المعلم أو أضف شعار المدرسة الرسمي ليظهر في اللعبة والشهادة.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة التخصيص"
            className="w-10 h-10 rounded-xl bg-white border-2 border-sky-200 text-slate-600 hover:bg-sky-50 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">عنوان اللعبة</span>
              <input
                type="text"
                value={draft.gameTitle}
                onChange={(e) => setDraft({ ...draft, gameTitle: e.target.value })}
                className="w-full rounded-xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
                required
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">عنوان الدرس</span>
              <input
                type="text"
                value={draft.lessonTitle}
                onChange={(e) => setDraft({ ...draft, lessonTitle: e.target.value })}
                className="w-full rounded-xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
                required
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">المادة</span>
              <input
                type="text"
                value={draft.subject}
                onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                className="w-full rounded-xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
                required
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">الصف / المرحلة</span>
              <input
                type="text"
                value={draft.grade}
                onChange={(e) => setDraft({ ...draft, grade: e.target.value })}
                className="w-full rounded-xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
                required
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">اسم المعلم / المعلمة (اختياري)</span>
              <input
                type="text"
                value={draft.teacherName}
                onChange={(e) => setDraft({ ...draft, teacherName: e.target.value })}
                placeholder="مثال: هيثم الشريف"
                className="w-full rounded-xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-extrabold text-slate-700">اسم المدرسة (اختياري)</span>
              <input
                type="text"
                value={draft.schoolName}
                onChange={(e) => setDraft({ ...draft, schoolName: e.target.value })}
                placeholder="مثال: زيد بن عمير الكندي"
                className="w-full rounded-xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
              />
            </label>
          </div>

          {/* Optional School Logo Upload */}
          <div className="rounded-2xl bg-sky-50/80 border border-sky-200 p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-700">
                الشعار الرسمي للمدرسة (اختياري)
              </span>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sky-300 text-xs font-extrabold text-sky-900 hover:bg-sky-100 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>رفع شعار</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="sr-only"
                  />
                </label>
                {draft.customLogoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, customLogoDataUrl: null })}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-extrabold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>إزالة</span>
                  </button>
                )}
              </div>
            </div>
            {draft.customLogoDataUrl && (
              <div className="flex items-center gap-3">
                <img
                  src={draft.customLogoDataUrl}
                  alt="معاينة الشعار المرفق"
                  className="w-12 h-12 rounded-xl object-contain bg-white border border-sky-200 p-1"
                />
                <span className="text-xs font-bold text-emerald-700">تم إرفاق الشعار بنجاح</span>
              </div>
            )}
            {uploadError && <p className="text-xs font-bold text-rose-700">{uploadError}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDraft({ ...DEFAULT_LESSON_CONFIG })}
              className="px-4 py-2.5 rounded-xl bg-white border-2 border-slate-200 text-xs sm:text-sm font-extrabold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>استعادة الافتراضي</span>
            </button>

            <button
              type="submit"
              className="game-btn-primary text-white font-display font-extrabold text-sm sm:text-base px-6 py-2.5 rounded-2xl flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>حفظ التغييرات</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
