import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import richText from "./richText.module.scss";
import type { RichTextProps } from "../../types";

export default function RichText({ text }: RichTextProps) {
  
  try {
    return (
      <section className={richText.richText}>
        <div className="u-wrapper u-wrapper--narrow">
            {text && (
                <>{documentToReactComponents(text)}</>
            )}
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
