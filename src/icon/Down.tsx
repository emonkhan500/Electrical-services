interface DownProps {
  className?: string;
}

const Down: React.FC<DownProps> = ({ className }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="6"
      viewBox="0 0 12 6"
      fill="none"
    >
      <path
        d="M10.3333 0.75L8.65883 2.43951C7.32345 3.78687 6.65575 4.46054 5.84194 4.56427C5.64255 4.58969 5.44078 4.58969 5.24139 4.56427C4.42758 4.46054 3.75989 3.78687 2.4245 2.43951L0.75 0.750001"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Down;
