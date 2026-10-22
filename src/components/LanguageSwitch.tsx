import { useLang, type Lang } from '../i18n/lang';

const options: { value: Lang; label: string; aria: string }[] = [
  { value: 'es', label: 'ES', aria: 'Español' },
  { value: 'en', label: 'EN', aria: 'English' },
];

export default function LanguageSwitch({ onChange }: { onChange?: () => void }) {
  const { lang, setLang } = useLang();

  return (
    <div className="inline-flex items-center text-sm font-semibold">
      {options.map((option, idx) => (
        <span key={option.value} className="inline-flex items-center">
          {idx > 0 && <span className="text-gray-300 mx-1.5">|</span>}
          <button
            onClick={() => {
              setLang(option.value);
              onChange?.();
            }}
            aria-label={option.aria}
            aria-pressed={lang === option.value}
            className={`transition-colors ${
              lang === option.value ? 'text-emerald-700' : 'text-gray-400 hover:text-emerald-600'
            }`}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}
