export default function Guest({ children }: { children: React.ReactElement }) {
    return (
        <div className="h-screen overflow-auto bg-primary">
            {children}
        </div>
    );
}
