/**
 * Long-form text for the legal pages. On wide screens the headings sit in their own column on the left, so the
 * page is used from edge to edge and the lines stay readable.
 */
export default function Prose({ className = '', children }) {
  return (
    <div
      className={`xl:grid xl:grid-cols-[18rem_minmax(0,1fr)] xl:gap-x-12 xl:[&>*]:col-start-2 xl:[&>h2]:col-start-1 xl:[&>h2+*]:!mt-10 [&_a]:font-medium [&_a]:text-brand-800 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-10 [&_h2]:text-xl [&_h2:first-of-type]:mt-8 [&_p]:mt-3 [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-body [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul_ul]:mt-2 [&_ul_ul]:list-[circle] [&_li]:text-base [&_li]:leading-relaxed [&_li]:text-body ${className}`}
    >
      {children}
    </div>
  )
}
