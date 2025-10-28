export function Logo(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="1" />
            <path d="M20.2 20.2c2.04-2.03.02-5.71-1.99-7.72-2.01-2.01-5.69-3.99-7.72-1.99-2.03 2.04-.02 5.71 1.99 7.72 2.01 2.01 5.69 3.99 7.72 1.99Z" />
            <path d="M3.8 3.8c-2.04 2.03-.02 5.71 1.99 7.72 2.01 2.01 5.69 3.99 7.72 1.99 2.03-2.04.02-5.71-1.99-7.72-2.01-2.01-5.69-3.99-7.72-1.99Z" />
        </svg>
    );
}
