import { Controller, Get, UseGuards, Request, Param } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';
import { AuthService } from './auth.service';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(private authService: AuthService) {}

  @Get('dashboard')
  @Roles('admin')
  getAdminDashboard(@Request() req) {
    return {
      message: 'Welcome to Admin Dashboard',
      user: req.user,
      stats: {
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
      },
    };
  }

  @Get('users')
  @Roles('admin')
  async getAllUsers() {
    return this.authService.getAllUsers();
  }

  @Get('profile')
  @Roles('admin')
  getAdminProfile(@Request() req) {
    return {
      message: 'Admin Profile',
      user: req.user,
      permissions: [
        'manage_users',
        'manage_products',
        'manage_orders',
        'view_analytics',
      ],
    };
  }

  @Get('make-admin/:email')
  @Roles('admin')
  async makeUserAdmin(@Request() req, @Param('email') email: string) {
    return this.authService.makeUserAdmin(email);
  }
}
