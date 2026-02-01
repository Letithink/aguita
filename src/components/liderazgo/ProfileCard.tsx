
        import { FileText } from 'lucide-react';
        
        // Inline simplified UI components since they don't exist in the project
        const Button = ({ className, variant, children, onClick }: any) => (
        <button 
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${className} ${variant === 'outline' ? 'border border-slate-200 bg-white hover:bg-slate-100 hover:text-slate-900' : ''}`}
            onClick={onClick}
        >
            {children}
        </button>
        );
        
        const Card = ({ className, children }: any) => (
        <div className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}>
            {children}
        </div>
        );
        
        const CardContent = ({ className, children }: any) => (
        <div className={`p-6 pt-0 ${className}`}>
            {children}
        </div>
        );

        interface ProfileCardProps {
        name: string;
        role: string;
        appointmentDate: string;
        imageUrl: string;
        onViewCV?: () => void;
        }

        export default function ProfileCard({
        name,
        role,
        appointmentDate,
        imageUrl,
        onViewCV
        }: ProfileCardProps) {
        return (
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-slate-200 bg-white">
            <CardContent className="p-0">
                <div className="aspect-square overflow-hidden bg-slate-100">
                <img
                    src={imageUrl}
                    alt={name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                </div>
                <div className="p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-1">{name}</h3>
                <p className="text-slate-600 font-medium mb-2">{role}</p>
                <p className="text-sm text-slate-500 mb-4">{appointmentDate}</p>
                <Button
                    variant="outline"
                    className="w-full border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors border"
                    onClick={onViewCV}
                >
                    <FileText className="w-4 h-4 mr-2" />
                    Ver Curriculum
                </Button>
                </div>
            </CardContent>
            </Card>
        );
        }
