import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  PlusCircle,
  BarChart3,
  UserCheck,
  Send,
  EyeOff,
  Building2,
  ArrowRight,
  School,
} from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-16 py-8 sm:py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto px-4 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#224248] dark:bg-[#18343b] text-white text-xs font-semibold shadow-xs border border-transparent dark:border-[#44A1A4]/30">
          <Lock className="w-3.5 h-3.5 text-[#FF9A00]" />
          <span>Zero Logging • Completely Confidential</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-[#224248] dark:text-[#d7eff1] tracking-tight leading-[1.15]">
          Raise Your Concern <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#224248] dark:from-[#d7eff1] via-[#325E6A] dark:via-[#7fc9cf] to-[#44A1A4] underline decoration-[#FF9A00]/60 underline-offset-8">
            100% Anonymously
          </span>
        </h1>

        <p className="text-base sm:text-xl text-[#325E6A] dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Raise your concern anonymously and help improve your organization. No student accounts, no identity tracking, and direct coordinator resolution.
        </p>

        {/* Hero CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
          <Button
            as={Link}
            to="/submit"
            size="lg"
            variant="accent"
            leftIcon={PlusCircle}
            className="w-full sm:w-auto shadow-md"
          >
            Submit Anonymous Grievance
          </Button>

          <Button
            as={Link}
            to="/institute/login"
            size="lg"
            variant="outline"
            leftIcon={Building2}
            className="w-full sm:w-auto dark:border-[#44A1A4]/40 dark:text-[#d7eff1] dark:hover:bg-[#142a2e]"
          >
            Institute Portal
          </Button>

          <Button
            as={Link}
            to="/coordinator/login"
            size="lg"
            variant="secondary"
            leftIcon={UserCheck}
            className="w-full sm:w-auto dark:border-[#44A1A4]/40 dark:text-[#d7eff1]"
          >
            Coordinator Sign In
          </Button>
        </div>
      </section>

      {/* Trust & Privacy Highlights */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card padding="default" className="space-y-3 bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40 hover:border-[#44A1A4]/50">
            <div className="w-12 h-12 rounded-xl bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#44A1A4] flex items-center justify-center">
              <EyeOff className="w-6 h-6 text-[#224248] dark:text-[#44A1A4]" />
            </div>
            <h3 className="text-lg font-bold text-[#224248] dark:text-[#d7eff1]">
              Zero Identity Exposure
            </h3>
            <p className="text-sm text-[#325E6A] dark:text-slate-400 leading-relaxed">
              Complainants submit without login, accounts, or IP logs. Submissions are strictly anonymous and encrypted.
            </p>
          </Card>

          <Card padding="default" className="space-y-3 bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40 hover:border-[#44A1A4]/50">
            <div className="w-12 h-12 rounded-xl bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#44A1A4] flex items-center justify-center">
              <Send className="w-6 h-6 text-[#224248] dark:text-[#44A1A4]" />
            </div>
            <h3 className="text-lg font-bold text-[#224248] dark:text-[#d7eff1]">
              Dynamic Institute Routing
            </h3>
            <p className="text-sm text-[#325E6A] dark:text-slate-400 leading-relaxed">
              Select your college to view active departments. Grievances are automatically assigned to the designated coordinator with immediate email alerts.
            </p>
          </Card>

          <Card padding="default" className="space-y-3 bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40 hover:border-[#44A1A4]/50">
            <div className="w-12 h-12 rounded-xl bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#44A1A4] flex items-center justify-center">
              <Lock className="w-6 h-6 text-[#224248] dark:text-[#44A1A4]" />
            </div>
            <h3 className="text-lg font-bold text-[#224248] dark:text-[#d7eff1]">
              Multi-Tenant Isolation
            </h3>
            <p className="text-sm text-[#325E6A] dark:text-slate-400 leading-relaxed">
              Institutes and coordinators operate within secure, private workspaces. Cross-organization access is strictly prevented.
            </p>
          </Card>
        </div>
      </section>

      {/* Two Portal Cards: Institute Admin & Coordinator */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card 1: Institute Onboarding & Management */}
          <div className="bg-white dark:bg-[#122428] rounded-3xl border border-[#224248]/15 dark:border-[#325E6A]/40 p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#d7eff1] text-xs font-semibold">
                <Building2 className="w-3.5 h-3.5 text-[#224248] dark:text-[#44A1A4]" />
                <span>For College & University Administrators</span>
              </div>
              <h2 className="text-2xl font-bold text-[#224248] dark:text-[#d7eff1]">
                Institute Workspace
              </h2>
              <p className="text-sm text-[#325E6A] dark:text-slate-400 leading-relaxed">
                Register your institution, configure departments, invite and manage department coordinators with Employee IDs, and maintain overall campus grievance oversight.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <Button
                as={Link}
                to="/institute/register"
                variant="accent"
                size="md"
                leftIcon={Building2}
                className="w-full sm:w-auto shadow-sm"
              >
                Register Institute
              </Button>
              <Button
                as={Link}
                to="/institute/login"
                variant="outline"
                size="md"
                className="w-full sm:w-auto dark:border-[#44A1A4]/40 dark:text-[#d7eff1] dark:hover:bg-[#142a2e]"
              >
                Institute Admin Login
              </Button>
            </div>
          </div>

          {/* Card 2: Department Coordinator Portal */}
          <div className="bg-gradient-to-br from-[#224248] to-[#325E6A] text-white rounded-3xl p-6 sm:p-8 shadow-elevated flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-slate-200 text-xs font-semibold border border-white/10">
                <UserCheck className="w-3.5 h-3.5 text-[#44A1A4]" />
                <span>For Department Coordinators</span>
              </div>
              <h2 className="text-2xl font-bold text-white">
                Coordinator Workspace
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Access grievances assigned exclusively to your department. Review evidence, update status (Under Review, In Progress, Resolved, Rejected), and submit internal remarks.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <Button
                as={Link}
                to="/coordinator/login"
                variant="accent"
                size="md"
                rightIcon={ArrowRight}
                className="w-full sm:w-auto shadow-md"
              >
                Coordinator Sign In
              </Button>
              <Button
                as={Link}
                to="/coordinator/activate"
                variant="secondary"
                size="md"
                className="w-full sm:w-auto bg-white/15 hover:bg-white/25 text-white border-white/20"
              >
                Activate Account
              </Button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
