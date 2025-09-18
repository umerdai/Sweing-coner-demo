import React from 'react';

type Props = {
  title: string;
  description: string;
  image?: string;
};

const Seo: React.FC<Props> = ({ title, description, image }) => {
  React.useEffect(() => {
    document.title = title;
    const desc = document.querySelector("meta[name='description']");
    if (desc) desc.setAttribute('content', description);
    else {
      const m = document.createElement('meta');
      m.name = 'description';
      m.content = description;
      document.head.appendChild(m);
    }

    if (image) {
      let og = document.querySelector("meta[property='og:image']") as HTMLMetaElement | null;
      if (og) og.content = image;
      else {
        og = document.createElement('meta');
        og.setAttribute('property', 'og:image');
        og.content = image;
        document.head.appendChild(og);
      }
    }
  }, [title, description, image]);

  return null;
};

export default Seo;
