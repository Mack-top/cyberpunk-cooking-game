import React, { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Database, Image, CalendarCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';

interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  lastUpdated?: string;
}

interface DashboardContext {
  project: Project;
}

const ProjectDashboard: React.FC = () => {
  const { project } = useOutletContext<DashboardContext>();
  const [assetCount, setAssetCount] = useState(0);
  const [gameplayRuleCount, setGameplayRuleCount] = useState(0);
  const [databaseTableCount, setDatabaseTableCount] = useState(0);
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const { toast } = useToast();
  const { token } = useAuth();

  useEffect(() => {
    if (!project?.id || !token) return;

    const projectId = project.id;

    const fetchCounts = async () => {
      try {
        // Fetch Assets Count
        const assetsRes = await fetch(`http://localhost:13002/api/assets?projectId=${projectId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (assetsRes.ok) {
          const assets = await assetsRes.json();
          setAssetCount(assets.length);
        }

        // Fetch Gameplay Rules Count
        const tasksRes = await fetch(`http://localhost:13002/api/tasks?projectId=${projectId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (tasksRes.ok) {
          const tasks = await tasksRes.json();
          // Filter 'rule' or 'event' related tasks if needed, or just count all 'gameplay' items
          // The current gameplay management page handles 'rule', 'event', 'script' types.
          // The backend stores them as 'tasks'.
          // We can just count all tasks for this project as a proxy for 'Gameplay Elements'
          setGameplayRuleCount(tasks.length);
        }

        // Fetch Database Tables Count
        const tablesRes = await fetch(`http://localhost:13002/api/user-tables/${projectId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (tablesRes.ok) {
          const tables = await tablesRes.json();
          setDatabaseTableCount(tables.length);
        }

      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      }
    };

    const fetchRecentActivities = async () => {
      try {
        const response = await fetch('http://localhost:13002/api/activities');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Activity[] = await response.json();
        setRecentActivities(data);
      } catch (error) {
        console.error("Failed to fetch recent activities:", error);
      }
    };

    fetchCounts();
    fetchRecentActivities();
  }, [project, token]);

  if (!project) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6"> {/* Removed container class as it's inside a layout */}
      <Card className="bg-gray-800 text-white border-gray-700 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-blue-400">项目仪表盘</CardTitle>
          <CardDescription className="text-gray-300">
            欢迎回到 {project.name}。查看项目的实时状态和关键指标。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-8 text-sm text-gray-400">
            <p>创建日期: {new Date(project.createdAt).toLocaleDateString()}</p>
            {project.lastUpdated && <p>最近更新: {project.lastUpdated}</p>}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Key Statistics */}
        <Card className="bg-gradient-to-br from-blue-900 to-purple-900 text-white shadow-lg border-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">资产总数</CardTitle>
            <Image className="h-5 w-5 text-blue-300" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assetCount}</div>
            <p className="text-xs text-gray-300">已上传的游戏资产</p>
            <Link to={`/admin/assets?projectId=${project.id}`}>
              <Button variant="link" className="text-blue-200 hover:text-blue-100 p-0 h-auto mt-2">
                查看所有资产 <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-900 to-teal-900 text-white shadow-lg border-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">玩法规则</CardTitle>
            <Code className="h-5 w-5 text-green-300" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{gameplayRuleCount}</div>
            <p className="text-xs text-gray-300">已定义的玩法逻辑</p>
            <Link to={`/admin/gameplay?projectId=${project.id}`}>
              <Button variant="link" className="text-green-200 hover:text-green-100 p-0 h-auto mt-2">
                管理玩法 <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-900 to-orange-900 text-white shadow-lg border-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">数据表</CardTitle>
            <Database className="h-5 w-5 text-red-300" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{databaseTableCount}</div>
            <p className="text-xs text-gray-300">已创建的数据库表</p>
            <Link to={`/admin/database?projectId=${project.id}`}>
              <Button variant="link" className="text-red-200 hover:text-red-100 p-0 h-auto mt-2">
                管理数据库 <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="bg-gray-800 text-white border-gray-700 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-200">最近活动</CardTitle>
          <CardDescription className="text-gray-400">平台内的最新操作记录。</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {recentActivities.map((activity) => (
              <li key={activity.id} className="flex items-start space-x-3">
                <CalendarCheck className="h-5 w-5 text-blue-400 mt-1 shrink-0" />
                <div>
                  <p className="text-gray-200">
                    <span className="font-semibold text-blue-300">[{activity.type}]</span> {activity.description}
                  </p>
                  <p className="text-xs text-gray-500">{new Date(activity.timestamp).toLocaleString()}</p>
                </div>
              </li>
            ))}
            {recentActivities.length === 0 && (
              <li className="text-gray-500 italic">暂无活动记录</li>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectDashboard;