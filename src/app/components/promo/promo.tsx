import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import promo from "./promo.module.scss";
import type { PromoProps } from "../../types";

export default function Promo({ centre, title, text, backgroundImage, backgroundColour, textColour }: PromoProps) {
  
  try {

    const style: React.CSSProperties = {
      ...(backgroundColour && { backgroundColor: `#${backgroundColour}` }),
      ...(textColour && { color: `#${textColour}`}),
      ...(backgroundImage && { backgroundImage: `url(${backgroundImage.url})` }),
    };

    console.log("Promo style:", style);

    return (
      <section className={`${promo.promo} ${!centre ? promo['promo--left-align'] : ''}`} style={style}>
        <div className="u-wrapper u-wrapper--narrow">
            {centre}
            {title &&
                <h2 className={promo.promo__title}>{ title }</h2>
            }
            {text && (
                <div className={promo.promo__content}>{documentToReactComponents(text)}</div>
            )}
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return <p>Failed to load data.</p>;
  }
}
