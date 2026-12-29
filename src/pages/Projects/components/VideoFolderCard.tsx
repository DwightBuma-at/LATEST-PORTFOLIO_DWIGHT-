import { Link } from 'react-router';
import { videos, type VideoFolder } from '@/data/videos';
import { useFocusMode } from '@/lib/focusMode';

function countLabel(folderId: string) {
  const count = videos.filter((video) => video.folder === folderId).length;
  return `${count} ${count === 1 ? 'video' : 'videos'}`;
}

/** A paper folder. On hover, the front tips open and the sheets slide up. */
export function VideoFolderCard({ folder }: { folder: VideoFolder }) {
  const { toPath } = useFocusMode();

  return (
    <Link
      to={toPath(`/projects?folder=${folder.id}`)}
      state={{ skipThinking: true }}
      className="group/folder block rounded-2xl p-3 transition-colors outline-none hover:bg-[#D97757]/7 focus-visible:ring-2 focus-visible:ring-[#D97757]"
    >
      <span
        aria-hidden="true"
        className="relative mx-auto block aspect-[5/4] w-full max-w-[220px] [perspective:700px]"
      >
        {/* Back of the folder, with its tab */}
        <span className="absolute top-[7%] left-[4%] h-[22%] w-[42%] rounded-t-[10px] bg-[#C4633F]" />
        <span className="absolute inset-x-[4%] top-[17%] bottom-[4%] rounded-[12px] rounded-tl-none bg-[#C4633F]" />
        {/* Sheets inside */}
        <span className="absolute inset-x-[13%] top-[23%] bottom-[14%] rounded-[8px] border border-[#E6E1D6] bg-[#F1EDE3] transition-transform duration-400 ease-out group-hover/folder:-translate-y-[13%] group-hover/folder:-rotate-3" />
        <span className="absolute inset-x-[10%] top-[27%] bottom-[12%] rounded-[8px] border border-[#E6E1D6] bg-white transition-transform duration-400 ease-out group-hover/folder:-translate-y-[9%] group-hover/folder:rotate-2" />
        {/* Front */}
        <span className="absolute inset-x-[4%] top-[34%] bottom-[4%] origin-bottom rounded-[12px] bg-[#D97757] shadow-[0_-2px_8px_rgba(80,30,10,0.14)] transition-transform duration-400 ease-out group-hover/folder:[transform:rotateX(-22deg)]" />
      </span>
      <span className="mt-3 block text-center text-[15px] leading-snug font-medium text-[#141413]">
        {folder.title}
      </span>
      <span className="mt-1 block text-center text-[13px] text-[#5C5B57] tabular-nums">
        {countLabel(folder.id)}
      </span>
    </Link>
  );
}
