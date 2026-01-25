import React, { useState, useEffect } from 'react';
import { useParams, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';

interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  // Add other fields as needed
}

const ProjectDetails: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { token } = useAuth();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const response = await fetch(`http://localhost:13002/api/projects/${projectId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Project not found');
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProject(data);
      } catch (error) {
        console.error("Failed to fetch project details:", error);
        toast({
          title: "加载失败",
          description: "无法加载项目详情。",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    if (projectId && token) {
      fetchProjectDetails();
    }
  }, [projectId, token, toast]);

  const getActiveTab = () => {
    if (location.pathname.endsWith(`/project/${projectId}`)) return 'dashboard';
    if (location.pathname.includes('/assets')) return 'assets';
    if (location.pathname.includes('/gameplay')) return 'gameplay';
    if (location.pathname.includes('/database')) return 'database';
    return 'dashboard';
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-white">
        <h2 className="text-2xl font-bold text-red-400">项目未找到</h2>
        <Button variant="ghost" onClick={() => navigate(-1)} className="mt-4 text-gray-300 hover:text-white">
          <ArrowLeft className="mr-2 h-4 w-4" /> 返回
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4">
        <Button variant="ghost" onClick={() => navigate('/admin/overview')} className="text-gray-300 hover:text-white">
          <ArrowLeft className="mr-2 h-4 w-4" /> 返回概览
        </Button>
      </div>
      <Card className="bg-gray-800 text-white border-gray-700 shadow-lg mb-8">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-blue-400">{project.name}</CardTitle>
          <CardDescription className="text-gray-300">{project.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400">创建日期: {new Date(project.createdAt).toLocaleDateString()}</p>
        </CardContent>
      </Card>

      <Tabs value={getActiveTab()} className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 bg-gray-700 mb-4 h-auto">
          <TabsTrigger value="dashboard" asChild className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white">
            <Link to={`/admin/project/${projectId}/dashboard`}>
              仪表盘
            </Link>
          </TabsTrigger>
          <TabsTrigger value="assets" asChild className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white">
            <Link to={`/admin/assets?projectId=${projectId}`}>
              资产管理
            </Link>
          </TabsTrigger>
          <TabsTrigger value="gameplay" asChild className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white">
            <Link to={`/admin/gameplay?projectId=${projectId}`}>
              玩法管理
            </Link>
          </TabsTrigger>
          <TabsTrigger value="database" asChild className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white">
            <Link to={`/admin/database?projectId=${projectId}`}>
              数据库管理
            </Link>
          </TabsTrigger>
        </TabsList>
        <Outlet context={{ project }} />
      </Tabs>
    </div>
  );
};

export default ProjectDetails;