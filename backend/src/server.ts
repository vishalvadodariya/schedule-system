import app from './app';
import prisma from './config/database';
import { env } from './config/env';

const PORT = env.PORT || 4000;

const startServer = async () => {
  try {
    // Test database connection
    console.log('🔌 Testing database connection...');
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Get database info
    const dbResult = await prisma.$queryRaw`SELECT DATABASE() as db, VERSION() as version`;
    const dbInfo = dbResult as Array<{ db: string; version: string }>;
    if (dbInfo && dbInfo[0]) {
      console.log(`📁 Database: ${dbInfo[0].db}`);
      console.log(`🗄️  MySQL Version: ${dbInfo[0].version?.split('-')[0]}`);
    }
    
    // Count tables
    const tables = await prisma.$queryRaw`
      SELECT COUNT(*) as count FROM information_schema.tables 
      WHERE table_schema = DATABASE()
    `;
    const tableCount = (tables as Array<{ count: bigint }>)[0]?.count || 0;
    console.log(`📊 Tables: ${tableCount}`);
    
    // Start server
    app.listen(PORT, () => {
      console.log('');
      console.log('🚀 Server started successfully');
      console.log('================================');
      console.log(`🌐 Port: ${PORT}`);
      console.log(`📍 URL: http://localhost:${PORT}`);
      console.log(`🔧 Environment: ${env.NODE_ENV}`);
      console.log('================================');
      console.log('📊 Database Connection Info:');
      console.log(`   DBeaver: jdbc:mysql://scheduler:schedulerpass@localhost:3306/scheduling_system`);
      console.log('================================');
      console.log('✨ Ready for requests');
    });
  } catch (error) {
    console.error('❌ Failed to start server:');
    console.error(error);
    process.exit(1);
  }
};

startServer();
