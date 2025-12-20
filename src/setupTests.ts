import '@testing-library/jest-dom';
import { URL, URLSearchParams } from 'url';
import { TextEncoder, TextDecoder } from 'util';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.URL = URL as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.URLSearchParams = URLSearchParams as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.TextEncoder = TextEncoder as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.TextDecoder = TextDecoder as any;
