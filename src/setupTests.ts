import '@testing-library/jest-dom';
import { URL, URLSearchParams } from 'url';
import { TextEncoder, TextDecoder } from 'util';

global.URL = URL as any;
global.URLSearchParams = URLSearchParams as any;
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
