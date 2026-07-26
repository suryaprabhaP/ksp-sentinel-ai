"""
Karnataka State Police - Sentinel AI Command Platform
Flask Application Entry Point

Main server setup, route blueprints, static file serving, and error handling.
"""

import logging
import os
from flask import Flask, jsonify, render_template
from flask_cors import CORS
from routes import chat_bp
from config import Config


def create_app():
    """
    Application factory initializing Flask server, application logging,
    and blueprint route registrations.
    """
    # 1. Initialize logging system
    log_directory = Config.BASE_DIR / 'logs'
    log_directory.mkdir(exist_ok=True)
    
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s [%(levelname)s] %(name)s: %(message)s',
        handlers=[
            logging.FileHandler(log_directory / 'application.log'),
            logging.StreamHandler()
        ]
    )
    
    logger = logging.getLogger("KSP_Sentinel_App")
    logger.info("Initializing KSP Sentinel Command AI Server...")

    # 2. Configure static distribution path for compiled React frontend
    frontend_dist_path = os.path.abspath(
        os.path.join(os.path.dirname(__file__), '..', 'frontend', 'dist')
    )

    app = Flask(
        __name__,
        template_folder=frontend_dist_path,
        static_folder=frontend_dist_path,
        static_url_path=''
    )
    app.config.from_object(Config)

    # Enable CORS for all routes (allows Catalyst frontend to call Render backend)
    CORS(app, resources={r"/*": {"origins": "*"}})

    # 3. Register route blueprints
    app.register_blueprint(chat_bp)

    # 4. Health check endpoint (required by Render.com)
    @app.route('/health', methods=['GET'])
    def health():
        return jsonify({"status": "ok", "service": "KSP Sentinel AI"}), 200

    # 5. Root web landing route serving SPA Single Page Application
    @app.route('/', methods=['GET'])
    def home():
        try:
            return render_template('index.html')
        except Exception:
            return jsonify({"status": "ok", "message": "KSP Sentinel AI Backend is running. Connect your frontend."}), 200

    # 5. Global Exception Handlers
    @app.errorhandler(404)
    def handle_not_found(error):
        return jsonify({
            "success": False,
            "error": "Requested resource endpoint was not found on KSP Sentinel server."
        }), 404
        
    @app.errorhandler(500)
    def handle_internal_error(error):
        return jsonify({
            "success": False,
            "error": "An internal server error occurred while processing the request."
        }), 500

    return app


if __name__ == '__main__':
    # Launch server — use PORT env var for Render.com, fallback to 5000 for local dev
    server_app = create_app()
    port = int(os.environ.get('PORT', 5000))
    server_app.run(host='0.0.0.0', port=port, debug=False, use_reloader=False)
