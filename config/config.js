// config/config.js
// Konfigurasi global untuk semua halaman

const CONFIG = {
    SUPABASE_URL: 'https://nrtbbooijermcglpzrcc.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ydGJib29pamVybWNnbHB6cmNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyNjEwNzcsImV4cCI6MjA4NzgzNzA3N30.eUMSdf4aDGVDevSyOnlGFry2S3tAMHQGK7PUTvp8edg',
    APP_NAME: 'VorCloud',
    APP_VERSION: '1.0.0',
    
    // Storage buckets
    STORAGE_BUCKETS: {
        FILES: 'user-files',
        BLOG_IMAGES: 'blog-images',
        AVATARS: 'avatars'
    },
    
    // Role levels
    ROLES: {
        USER: 1,
        ADMIN: 2,
        SUPER_ADMIN: 3
    },
    
    // File upload limits (in bytes)
    MAX_FILE_SIZE: 100 * 1024 * 1024, // 100MB
    ALLOWED_FILE_TYPES: [
        'image/jpeg',
        'image/png',
        'image/gif',
        'image/webp',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/plain',
        'application/zip',
        'application/x-rar-compressed'
    ],
    
    // Pagination
    ITEMS_PER_PAGE: 20
};

// Inisialisasi Supabase client
const supabase = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);

// Fungsi helper global
const Helpers = {
    // Cek apakah user sudah login
    async requireAuth(redirectTo = '/login.html') {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            window.location.href = redirectTo;
            return null;
        }
        return user;
    },
    
    // Cek role user
    async getUserRole() {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return null;
        
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single();
            
        return profile?.role || CONFIG.ROLES.USER;
    },
    
    // Cek akses admin
    async requireAdmin() {
        const user = await this.requireAuth();
        const role = await this.getUserRole();
        
        if (role < CONFIG.ROLES.ADMIN) {
            window.location.href = '/dashboard.html';
            return false;
        }
        return true;
    },
    
    // Cek akses super admin
    async requireSuperAdmin() {
        const user = await this.requireAuth();
        const role = await this.getUserRole();
        
        if (role < CONFIG.ROLES.SUPER_ADMIN) {
            window.location.href = '/dashboard.html';
            return false;
        }
        return true;
    },
    
    // Format file size
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },
    
    // Format date
    formatDate(date) {
        return new Date(date).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    // Show notification
    showNotification(message, type = 'info') {
        // Implementasi notifikasi bisa disesuaikan
        alert(message);
    }
};
