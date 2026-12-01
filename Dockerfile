# Local preview of the site with the same gems as GitHub Pages (github-pages 197 needs Ruby 2.7).
# Usage: docker compose up --build   (see README.md)
FROM ruby:2.7

# Gems live outside the site folder, because the site folder is replaced by a volume at runtime.
WORKDIR /usr/src/app
COPY Gemfile ./
RUN bundle install --quiet

ENV BUNDLE_GEMFILE=/usr/src/app/Gemfile

WORKDIR /srv/jekyll
EXPOSE 4000 35729

CMD ["bundle", "exec", "jekyll", "serve", "--host", "0.0.0.0", "--livereload", "--force_polling"]
