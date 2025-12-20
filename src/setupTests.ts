import '@testing-library/jest-dom';
import { URL, URLSearchParams } from 'url';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.URL = URL as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.URLSearchParams = URLSearchParams as any;
