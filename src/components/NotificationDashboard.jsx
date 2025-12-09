import { Download, Eye, File } from 'lucide-react';

const NotificationDashboard = () => {
    // Dummy notifications data
    const notifications = [
        {
            id: 1,
            title: 'MCC NEET PG 09-12-2025',
            date: '09-12-2025',
            isNew: true,
            pdfUrl: '#'
        },
        {
            id: 2,
            title: 'MCC NEET PG Round 2 Results',
            date: '08-12-2025',
            isNew: true,
            pdfUrl: '#'
        },
        {
            id: 3,
            title: 'NEET UG Counselling Updates',
            date: '07-12-2025',
            isNew: false,
            pdfUrl: '#'
        },
        {
            id: 4,
            title: 'JEE Main Session 2 Registration',
            date: '06-12-2025',
            isNew: false,
            pdfUrl: '#'
        },
        {
            id: 5,
            title: 'MBBS Admission Guidelines 2025',
            date: '05-12-2025',
            isNew: false,
            pdfUrl: '#'
        },
        {
            id: 6,
            title: 'State Quota Counselling Schedule',
            date: '04-12-2025',
            isNew: false,
            pdfUrl: '#'
        },
        {
            id: 7,
            title: 'Management Quota Seat Availability',
            date: '03-12-2025',
            isNew: false,
            pdfUrl: '#'
        },
        {
            id: 8,
            title: 'Engineering College Cut-offs 2025',
            date: '02-12-2025',
            isNew: false,
            pdfUrl: '#'
        }
    ];

    return (
        <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-primary">Latest Notifications</h2>
                <a href="#" className="text-secondary hover:text-secondary-dark font-semibold text-sm cursor-pointer">
                    View All →
                </a>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {notifications.map((notification) => (
                    <div
                        key={notification.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all hover:border-secondary cursor-pointer"
                    >
                        <div className="flex items-start gap-3">
                            {/* File Icon */}
                            <div className="bg-primary/10 p-2 rounded">
                                <File className="w-5 h-5 text-primary" />
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <div className="flex items-start justify-between gap-2">
                                    <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                                        {notification.title}
                                        {notification.isNew && (
                                            <span className="bg-secondary text-white text-xs px-2 py-0.5 rounded-full font-bold">
                                                New
                                            </span>
                                        )}
                                    </h3>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">{notification.date}</p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <a
                                    href={notification.pdfUrl}
                                    className="bg-gray-100 hover:bg-secondary hover:text-white p-2 rounded transition-colors cursor-pointer"
                                    title="Download"
                                >
                                    <Download className="w-4 h-4" />
                                </a>
                                <a
                                    href={notification.pdfUrl}
                                    className="bg-gray-100 hover:bg-primary hover:text-white p-2 rounded transition-colors cursor-pointer"
                                    title="View"
                                >
                                    <Eye className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationDashboard;
