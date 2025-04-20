# use PHP 8.2
FROM php:8.2-fpm

# Disable BuildKit metadata collection to prevent Git warnings
ARG BUILDKIT_SBOM_SCAN_CONTEXT=false

# Install system dependencies in a single RUN command to reduce layers
RUN apt-get update && apt-get install -y \
  libzip-dev \
  zip \
  unzip \
  libfreetype-dev \
  libjpeg62-turbo-dev \
  libpng-dev \
  libwebp-dev \
  zlib1g-dev \
  libonig-dev \
  libxml2-dev \
  && apt-get clean \
  && rm -rf /var/lib/apt/lists/*

# Configure and install PHP extensions
RUN docker-php-ext-configure gd --with-freetype --with-jpeg --with-webp \
  && docker-php-ext-install -j$(nproc) \
  pdo \
  pdo_mysql \
  mysqli \
  mbstring \
  exif \
  pcntl \
  bcmath \
  gd \
  zip \
  opcache

# Install Composer
COPY --from=composer:2.6.5 /usr/bin/composer /usr/local/bin/composer

# Set working directory
WORKDIR /var/www/app

# Copy application files
COPY . .

# Create and set permissions for Laravel directories
RUN mkdir -p bootstrap/cache storage/framework/{sessions,views,cache} \
  && chown -R www-data:www-data /var/www/app \
  && chmod -R 775 storage \
  && chmod -R 775 bootstrap/cache

# Install PHP dependencies (separate step for better caching)
RUN composer install --no-dev --optimize-autoloader

# Set the default command to run php-fpm
CMD ["php-fpm"]