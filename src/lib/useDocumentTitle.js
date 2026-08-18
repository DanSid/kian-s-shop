import { useEffect } from 'react';

/* Pages own their own <title>; App only handles the static routes.
   Effects run in tree order, so a page's title always lands after App's default. */
export default function useDocumentTitle(title) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
}
