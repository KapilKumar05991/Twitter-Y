export default function (rawDate: string) {
    const now = new Date();
    const created = new Date(rawDate);
    const diff = Math.floor((now.getTime() - created.getTime()) / 1000);

    if (diff < 60) {
        return `${diff}s`;
    } else if (diff < 3600) {
        const mins = Math.floor(diff / 60);
        return `${mins}m`;
    } else if (diff < 86400) {
        const hours = Math.floor(diff / 3600);
        return `${hours}h`;
    } else if (diff < 31536000) {
        const days = Math.floor(diff / 86400);
        return `${days}d`;
    } else {
        const years = Math.floor(diff / 31536000);
        return `${years}y`;
    }
}