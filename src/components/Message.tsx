import { Link } from 'react-router-dom';
import { button } from '../lib/styles';

// Full-page note for errors and missing pages
export default function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="gutter flex min-h-[60svh] flex-col items-start justify-center py-16">
      <h1 className="text-[clamp(36px,6vw,80px)] leading-none">{title}</h1>
      <p className="mt-5 mb-8 text-lg">{text}</p>
      <Link to="/" className={button.primary}>
        Back to home
      </Link>
    </div>
  );
}
