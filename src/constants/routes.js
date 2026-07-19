/** Central route table — never hardcode paths inside components. */
export const ROUTES = {
  HOME: '/',
  COMPONENTS: '/components',
  COMPONENT_DETAILS: '/components/:id',
  DOCS: '/docs',
  ABOUT: '/about',
};

/** Build the detail-page path for a component id. */
export const componentPath = (id) => `${ROUTES.COMPONENTS}/${id}`;
