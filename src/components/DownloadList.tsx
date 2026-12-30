import type { DownloadFile } from '@/lib/queries'

/** Download buttons for the files uploaded in the Studio. */
export function DownloadList({ files }: { files: DownloadFile[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {files
        .filter((f) => f.url)
        .map((f) => (
          <li key={f.title}>
            <a href={`${f.url}?dl=`} className="button button--white w-full text-center">
              {f.title}
              {f.extension ? ` (.${f.extension})` : ''}
            </a>
          </li>
        ))}
    </ul>
  )
}
