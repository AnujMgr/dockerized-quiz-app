export default function Guest({ children }: { children: React.ReactElement }) {
    return (
        <div className="min-h-screen bg-primary">
            {children}
        </div>
    );
}
